// Node 22.13+. All provider credentials remain on the server.
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, timingSafeEqual } from "node:crypto";

const root = fileURLToPath(new URL("./public/", import.meta.url));
const prompts = JSON.parse(
  await readFile(new URL("./config/prompts.json", import.meta.url), "utf8"),
);
// 내담자 1~5번의 LIVE 음성 페르소나. 빈 문자열이면 공통 voice 프롬프트만 사용한다.
const personas = JSON.parse(
  await readFile(new URL("./config/personas.json", import.meta.url), "utf8"),
);
const users = JSON.parse(process.env.STUDY_USERS || "{}");
if (
  !users ||
  Array.isArray(users) ||
  typeof users !== "object" ||
  Object.entries(users).some(
    ([name, pw]) =>
      !name || name.includes(":") || typeof pw !== "string" || !pw.trim(),
  )
)
  throw Error(
    "STUDY_USERS에는 사용자 이름과 비밀번호를 JSON 객체로 입력하세요.",
  );
const protectedMode = Object.keys(users).length > 0;
const deployed = process.env.NODE_ENV === "production" || !!process.env.RENDER;
if (deployed && !protectedMode)
  throw Error("배포 전에 STUDY_USERS에 사용할 계정을 설정하세요.");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};
function identity(req) {
  if (!protectedMode) return "local";
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Basic" || !token) return null;
  const value = Buffer.from(token, "base64").toString("utf8"),
    i = value.indexOf(":");
  const name = value.slice(0, i),
    pw = value.slice(i + 1);
  const digest = (v) => createHash("sha256").update(v).digest();
  return i > 0 &&
    Object.hasOwn(users, name) &&
    timingSafeEqual(digest(pw), digest(users[name]))
    ? name
    : null;
}
function send(res, status, value, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(type.startsWith("application/json") ? JSON.stringify(value) : value);
}
async function body(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 150000) throw Error("SIZE");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
const intakeFormat =
  '반드시 JSON 객체를 반환한다. profile은 [가명, "나이 · 직업", 호소 주제, 1회기 첫 발화, 생활 맥락, 2회기 시작 발화] 문자열 6개. rows는 [항목명, 내용] 쌍의 배열. 성명/직업·소속/내방 경위/주호소/증상 및 경과/위험성 선별/이전 상담/복용 약물/상담 기대/접수자 소견을 포함한다. profile과 rows는 동일 인물이어야 한다.';
// 피드백 공통 규칙(config/feedback-rules.md). 요청마다 새로 읽으므로 저장만 하면 바로 반영된다.
const feedbackKinds = new Set(["feedback", "theory", "hypothesis"]);
const feedbackRules = async () =>
  "\n\n" +
  (await readFile(new URL("./config/feedback-rules.md", import.meta.url), "utf8")).trim();
async function gemini(kind, context) {
  const model = process.env.GEMINI_MODEL || "gemini-4-hydrogen";
  const jsonMode = ["intake", "transcript", "feedback"].includes(kind);
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) +
      ":generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      signal: AbortSignal.timeout(90000),
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text:
                prompts[kind] +
                (kind === "intake" ? " " + intakeFormat : "") +
                (feedbackKinds.has(kind) ? await feedbackRules() : ""),
            },
          ],
        },
        contents: [
          { role: "user", parts: [{ text: JSON.stringify(context) }] },
        ],
        ...(jsonMode
          ? { generationConfig: { responseMimeType: "application/json" } }
          : {}),
      }),
    },
  );
  if (!response.ok) throw Error("Gemini " + response.status);
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts
    ?.filter((p) => !p.thought)
    .map((p) => p.text || "")
    .join("")
    .trim();
  if (!text) throw Error("Gemini empty response");
  return text;
}
// 이론 기반 피드백 프롬프트: 공통 부분 + 선택한 이론의 "## 이론명" 부분만 보낸다.
// config/theory-feedback.md 는 요청마다 새로 읽으므로 저장만 하면 바로 반영된다.
async function theoryPrompt(lens) {
  const text = await readFile(
    new URL("./config/theory-feedback.md", import.meta.url),
    "utf8",
  );
  const [common, rest = ""] = text.split(/^# 이론별 기준.*$/m);
  const section = rest
    .split(/^(?=## )/m)
    .find((s) => s.startsWith("## ") && s.split("\n")[0].includes(String(lens || "")));
  // 화면의 "사례에 적용할 때 살펴볼 것"(public/theories.json 의 apply)을 번호 목록으로 넣는다.
  // 피드백은 이 번호를 기준으로 점검하므로, theories.json 을 고치면 피드백 기준도 함께 바뀐다.
  let apply = [];
  try {
    const list = JSON.parse(
      await readFile(new URL("./public/theories.json", import.meta.url), "utf8"),
    );
    apply = list.find((t) => t.name === String(lens || ""))?.apply || [];
  } catch (e) {
    console.error("theories.json 읽기 실패:", e.message);
  }
  return (
    common.trim() +
    (await feedbackRules()) +
    (section ? "\n\n[선택한 이론의 기준]\n" + section.trim() : "") +
    (apply.length
      ? "\n\n[사례에 적용할 때 살펴볼 것 — 수련생이 화면에서 본 점검 목록]\n" +
        apply.map((a, i) => i + 1 + ". " + a).join("\n")
      : "")
  );
}
// 2회기 피드백을 화면에서 세 영역(사례개념화 / 롤플레잉 / 다음 회기)으로 나눠 그릴 수 있도록 서버가 붙이는 형식 지시.
const theoryFormat =
  '\n\n[출력 형식 — 반드시 지킬 것]\nJSON 객체로만 반환한다. 마크다운 기호(#, *, **)는 쓰지 않는다.\n{"case":{"summary":"사례개념화 한 줄 총평","strengths":[{"point":"잘 짚은 점","evidence":"근거(수련생 글·내담자 말 인용)"}],"improve":[{"point":"더 살펴볼 점","evidence":"근거","suggestion":"스스로 답을 찾게 하는 점검 질문 하나(고쳐 쓴 문장 아님)"}],"example":"현재와 다른 가상 내담자 사례의 모범 개념화: 첫 문장에 그 사례 소개 한 줄, 이어서 3~4문장"},"roleplay":{"summary":"롤플레잉 한 줄 총평","good":[{"quote":"상담자 발화 그대로","why":"이 이론에서 잘 맞는 이유 한 문장"}],"alt":[{"quote":"상담자 발화 그대로","why":"다르게 해 볼 이유 한 문장","try":"다른 가상 장면의 모범 반응: \"상황 한 줄 → 상담자 발화\" 형식"}]},"next":{"preview":"3회기에서 이어 갈 방향 1~2문장","questions":["3회기에 살펴볼 주제나 확인할 점(상담자가 할 말을 대신 쓰지 않음)"]}}\nstrengths 1~2개, improve 1개(꼭 필요할 때만 2개), good 1개, alt 1개, questions 2개. 모든 칸을 짧게 쓴다: summary는 한 문장, point·why·try는 한 문장, evidence는 짧은 인용과 한 문장. 상담자 발화가 없어 good이나 alt를 채울 수 없으면 빈 배열로 두고 roleplay.summary에 그 사실을 적는다.';
function checkTheory(text) {
  const d = JSON.parse(text),
    str = (v) => typeof v === "string" && v.trim(),
    arr = (v) => Array.isArray(v);
  if (
    !str(d?.case?.summary) ||
    !arr(d.case.strengths) ||
    !arr(d.case.improve) ||
    !str(d.case.example) ||
    !str(d?.roleplay?.summary) ||
    !arr(d.roleplay.good) ||
    !arr(d.roleplay.alt) ||
    !str(d?.next?.preview) ||
    !arr(d.next.questions)
  )
    throw Error("theory 피드백 형식 오류");
  return JSON.stringify(d);
}
async function reviewCase(context) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    signal: AbortSignal.timeout(90000),
    headers: {
      Authorization: "Bearer " + process.env.OPENAI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.OPENAI_FEEDBACK_MODEL || "gpt-4.1-mini",
      store: false,
      instructions: (await theoryPrompt(context?.lens)) + theoryFormat,
      // json_object 형식은 입력에 'json'이라는 단어가 있어야 한다.
      input: "입력 자료(json):\n" + JSON.stringify(context),
      text: { format: { type: "json_object" } },
    }),
  });
  if (!response.ok) throw Error("OpenAI feedback " + response.status);
  const data = await response.json(),
    text = data.output
      ?.flatMap((i) => i.content || [])
      .filter((p) => p.type === "output_text")
      .map((p) => p.text)
      .join("");
  if (!text) throw Error("OpenAI empty response");
  return checkTheory(text);
}
async function reviewCaseRetry(context) {
  let last;
  for (let i = 0; i < 2; i++) {
    try {
      return await reviewCase(context);
    } catch (e) {
      last = e;
      console.error("theory 피드백 재시도 (" + (i + 1) + "/2):", e.message);
    }
  }
  throw last;
}
// 미시 기술: 내담자 3명 생성과 피드백. 프롬프트는 config/micro-*.md 에서 요청마다 새로 읽으므로
// 파일을 고치고 저장하면 서버 재시작 없이 바로 반영된다. 아래 형식 지시는 화면이 읽을 수 있도록 서버가 덧붙인다.
const microFormat = {
  clients:
    '\n\n[출력 형식 — 반드시 지킬 것]\n서로 다른 가상 내담자 정확히 3명을 JSON 객체로만 반환한다: {"clients":[{"name":"가명","gender":"남 또는 여","profile":"나이 · 직업","topic":"호소 주제 한 줄","client_first":"내담자가 먼저 꺼내는 말","counselor":"상담자의 반응","client_second":"내담자가 이어서 하는 말"}]}. gender는 "남" 또는 "여" 한 글자이고 가명·직업·발화 내용과 일치해야 한다. client_first와 client_second는 반드시 내담자 본인이 자기 경험을 1인칭으로 말하는 문장이고, 상담자에게 질문하거나 상담자처럼 묻지 않는다. counselor는 실제 상담자가 말하듯 짧고 자연스러운 1~2문장이다. 상담자와 내담자 모두 내담자 나이와 상관없이 "~요"로 끝나는 부드러운 해요체를 쓰고, 반말과 "~다"로 끝나는 말("~겠다", "~구나")은 절대 쓰지 않는다. "~습니다"체처럼 딱딱한 말투도 피한다. 수련생은 client_second 다음에 상담자로서 skill 기법으로 응답하게 되므로, 수련생이 할 말을 client_second에 미리 쓰지 않는다. 화자 이름표("내담자:", "상담자:")는 쓰지 않는다. avoid에 있는 인물·주제와 겹치지 않게 한다.',
  feedback:
    '\n\n[출력 형식 — 반드시 지킬 것]\nJSON 객체로만 반환한다: {"summary":"총평","checks":[{"item":"criteria 항목 문장 그대로","result":"충족 | 부분 충족 | 미충족","comment":"근거 한 문장"}],"examples":[{"scene":"다른 가상 내담자 소개와 마지막 발화","answer":"그 장면의 모범 답안","reason":"충족한 항목"}],"emotions":[{"word":"모범 장면의 감정 단어","meaning":"그 장면에서의 뜻"}]}. checks는 criteria의 모든 항목을 같은 순서로 하나씩, result는 "충족", "부분 충족", "미충족" 중 하나. examples는 정확히 1개이고 현재 내담자와 다른 장면이다. 현재 장면에 대한 정답이나 수련생 답변을 고친 문장은 어디에도 쓰지 않는다. emotions는 1개 이상. 입력의 answer가 평가할 수련생의 답변이고, checked는 수련생이 스스로 체크한 체크리스트 항목이다.',
  case:
    '\n\n[출력 형식 — 반드시 지킬 것]\nJSON 객체로만 반환한다: {"gender":"남 또는 여","profile":["가명","나이 · 직업","호소 주제 한 줄","1회기 첫 발화","생활 맥락","2회기 시작 발화"],"rows":[["항목명","내용"]]}. gender는 "남" 또는 "여" 한 글자이고 가명·직업·기록 내용과 일치해야 한다. profile은 정확히 문자열 6개이고 두 번째는 "29세 · 회사원(마케팅팀)"처럼 나이와 직업을 " · "로 잇는다. rows는 [항목명, 내용] 쌍의 배열로 성명 / 직업·소속 / 내방 경위 / 주호소 (내담자 표현) / 증상 및 경과 / 성장 배경·가족 / 강점·지지 자원 / 위험성 선별 / 이전 상담 / 복용 약물 / 상담 기대 / 접수자 소견을 이 순서로 모두 포함한다. profile의 발화에는 따옴표를 붙이지 않는다. profile의 두 발화는 내담자가 상담자에게 하는 말이므로 나이와 상관없이 "~요"로 끝나는 해요체로 쓰고 반말이나 "~다"로 끝나는 말은 쓰지 않는다. 성명 칸에는 "박지민 (가명) · 여 · 20세"처럼 이름 뒤에 "(가명)"이라는 글자를 그대로 붙이고 성별과 나이를 잇는다. profile과 rows는 같은 인물이어야 한다.',
  hypothesis:
    '\n\n[출력 형식 — 반드시 지킬 것]\nJSON 객체로만 반환한다. 마크다운 기호(#, *, **)는 쓰지 않는다.\n{"summary":"한두 문장 총평","intake":{"good":"접수 기록에서 잘 활용한 단서와 근거 한두 문장","missed":"접수 기록에서 더 살펴볼 단서를 스스로 찾게 하는 질문 한 문장"},"fiveP":[{"item":"5P 항목 이름 그대로","level":"충분 또는 보완 필요","comment":"수련생 글을 짧게 인용한 근거 한 문장"}],"hypothesis":{"strength":"가설에서 잘한 점 한 문장(인용 포함)","improve":"가설에서 보완할 점 한 문장","question":"스스로 답을 찾게 하는 점검 질문 하나"},"next":["2회기에서 내담자에게 확인하거나 더 탐색해 볼 주제(상담자가 할 말을 대신 쓰지 않음)"]}\nfiveP는 입력의 다섯 항목을 같은 순서로 모두 담는다. next는 2~3개. 모든 칸을 짧게 쓴다. level을 제외한 모든 칸은 해요체 완결 문장("~했어요", "~해 보세요", "~일까요?")으로 끝맺고, 명사형·개조식 끝맺음("~함", "~필요", "~부족", "~확인")이나 "~습니다"·"~한다"체를 섞지 않는다.',
};
// 프롬프트 파일. 참고 사례(reference-cases.md)는 인물을 만드는 두 프롬프트 뒤에 자동으로 붙는다.
const promptFile = {
  clients: "micro-clients.md",
  feedback: "micro-feedback.md",
  case: "case-intake.md",
  hypothesis: "hypothesis-feedback.md",
};
const withReference = new Set(["clients", "case"]);
function checkCase(text) {
  const d = JSON.parse(text),
    str = (v) => typeof v === "string" && v.trim();
  if (!/^(남|여)$/.test(String(d.gender).trim())) throw Error("gender 누락");
  if (!Array.isArray(d.profile) || d.profile.length !== 6 || !d.profile.every(str))
    throw Error("profile 형식 오류");
  if (
    !Array.isArray(d.rows) ||
    d.rows.length < 8 ||
    !d.rows.every((r) => Array.isArray(r) && r.length === 2 && r.every(str))
  )
    throw Error("rows 형식 오류");
  if (soundsLikeCounselor(d.profile[3]) || soundsLikeCounselor(d.profile[5]))
    throw Error("내담자 발화가 상담자 질문처럼 생성됨");
  d.gender = d.gender.trim();
  // 대화창에 그대로 나오는 발화라 앞뒤 따옴표를 뗀다.
  d.profile = d.profile.map((t) => t.trim().replace(/^["“'‘]+|["”'’]+$/g, ""));
  return JSON.stringify(d);
}
async function withRetry(kind, context, check) {
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      return check(await microCall(kind, context));
    } catch (e) {
      last = e;
      console.error(kind + " 생성 재시도 (" + (i + 1) + "/3):", e.message);
    }
  }
  throw last;
}
// 내담자 말이 상담자의 질문처럼 생겼는지 본다. 예: "~하셨는데, ~있을까요?", "~어떠셨어요?"
const sentences = (t) => t.split(/(?<=[.?!…])\s+/).filter(Boolean);
function soundsLikeCounselor(text) {
  const last = sentences(text.trim()).pop() || "";
  return (
    /[?？]$/.test(last) &&
    /(셨|시나요|세요|실까요|시겠어요|있을까요|있으신가요|어떠|말씀해|들려주)/.test(last)
  );
}
// 반말로 끝나는 문장이 있는지 본다. 예: "~구나.", "~겠다.", "~니?", "~해 봐.", "~했어?"
// 존댓말 "~요", "~죠", "~까요", "~습니다", "~세요"로 끝나는 문장은 통과한다.
function isBanmal(text) {
  return sentences(String(text).trim()).some((s) => {
    const t = s.replace(/[.?!…~"”’')\s]+$/u, "");
    // "아…", "음…" 같은 짧은 추임새는 반말로 보지 않는다.
    if (t.replace(/[\s,]/g, "").length <= 2 || /(요|죠|니다|까|세요|시오)$/.test(t))
      return false;
    // "~다"로 끝나는 평서형("힘들었겠다", "그랬다")도 반말로 본다. "~니다"는 위에서 통과한다.
    return /(구나|구먼|니|렴|봐|냐|거야|잖아|었어|았어|였어|했어|했지|겠어|겠지|할게|줄게|는 거지|던 거지|다)$/.test(t);
  });
}
// 이름표가 붙은 세 발화를 화면이 쓰는 turns 배열로 바꾸고, 역할이 뒤바뀐 결과는 걸러 낸다.
function toTurns(data) {
  const str = (v) => typeof v === "string" && v.trim();
  const clean = (v) => v.trim().replace(/^(내담자|상담자)\s*[:：]\s*/, "");
  if (!Array.isArray(data?.clients) || data.clients.length !== 3)
    throw Error("clients 3명이 아님");
  for (const c of data.clients) {
    if (!str(c.client_first) || !str(c.counselor) || !str(c.client_second))
      throw Error("발화 누락");
    c.turns = [clean(c.client_first), clean(c.counselor), clean(c.client_second)];
    if (soundsLikeCounselor(c.turns[0]) || soundsLikeCounselor(c.turns[2]))
      throw Error("내담자 발화가 상담자 질문처럼 생성됨: " + c.turns[2]);
    if (c.turns[1].length < 8) throw Error("상담자 반응이 너무 짧음");
    if (isBanmal(c.turns[1])) throw Error("상담자 반말이 생성됨: " + c.turns[1]);
    delete c.client_first;
    delete c.counselor;
    delete c.client_second;
  }
  return JSON.stringify(data);
}
async function microCall(kind, context) {
  const read = (name) =>
    readFile(new URL("./config/" + name, import.meta.url), "utf8");
  let prompt = (await read(promptFile[kind])).trim();
  if (withReference.has(kind))
    prompt += "\n\n" + (await read("reference-cases.md")).trim();
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    signal: AbortSignal.timeout(90000),
    headers: {
      Authorization: "Bearer " + process.env.OPENAI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model:
        process.env.OPENAI_MICRO_MODEL ||
        process.env.OPENAI_FEEDBACK_MODEL ||
        "gpt-4.1-mini",
      store: false,
      instructions:
        prompt +
        (feedbackKinds.has(kind) ? await feedbackRules() : "") +
        microFormat[kind],
      // json_object 형식은 입력에 'json'이라는 단어가 있어야 한다.
      input: "입력 자료(json):\n" + JSON.stringify(context),
      text: { format: { type: "json_object" } },
    }),
  });
  if (!response.ok)
    throw Error(
      "OpenAI micro " +
        response.status +
        " " +
        ((await response.json().catch(() => null))?.error?.message || ""),
    );
  const data = await response.json(),
    text = data.output
      ?.flatMap((i) => i.content || [])
      .filter((p) => p.type === "output_text")
      .map((p) => p.text)
      .join("");
  if (!text) throw Error("OpenAI empty response");
  return text;
}
// 음성 내담자에게 줄 자료를 사람이 읽는 글로 정리한다 (JSON 덩어리보다 역할 몰입이 잘 된다).
function voiceBrief(ctx = {}) {
  const s = (v) => (typeof v === "string" ? v.trim() : "");
  const list = (v) => (Array.isArray(v) ? v : []);
  const p = list(ctx.profile);
  const talk = (chat) =>
    list(chat)
      .filter((m) => m && s(m.text))
      .map((m) => (m.who === "me" ? "상담자: " : "나(내담자): ") + s(m.text))
      .join("\n");
  const parts = [
    "[내담자 정보]\n이름: " +
      s(p[0]) +
      "\n성별: " +
      (s(ctx.gender) || "기록 참고") +
      "\n나이·직업: " +
      s(p[1]) +
      "\n호소 주제: " +
      s(p[2]) +
      "\n생활 맥락: " +
      s(p[4]),
    "[접수면접 기록]\n" +
      list(ctx.intake)
        .filter((r) => Array.isArray(r) && r.length === 2)
        .map(([k, v]) => "- " + s(k) + ": " + s(v))
        .join("\n"),
    ...list(ctx.history).map(
      (h) =>
        "[이전 회기 대화 · " + (Number(h?.session) || "") + "회기]\n" + talk(h?.chat),
    ),
    "[이번 회기] " + (Number(ctx.session) || 2) + "회기",
    "[이번 회기 시작 발화]\n" +
      (Number(ctx.session) === 1
        ? s(p[3])
        : Number(ctx.session) === 3
          ? "저번에 나눴던 이야기를 오늘 조금 더 해 보고 싶어요."
          : s(p[5])),
    "[이번 회기 대화]\n" + (talk(ctx.chat) || "(아직 없음)"),
  ];
  return parts.join("\n\n");
}
// 1·3회기 문자 대화: 상담자(수련생)의 말에 내담자가 OpenAI로 답한다.
// 프롬프트는 config/text-client.md 이고 요청마다 새로 읽으므로 저장만 하면 바로 반영된다.
async function textClient(context, client) {
  const persona =
    Number.isInteger(client) && typeof personas[client] === "string"
      ? personas[client].trim()
      : "";
  const prompt = (
    await readFile(new URL("./config/text-client.md", import.meta.url), "utf8")
  ).trim();
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    signal: AbortSignal.timeout(60000),
    headers: {
      Authorization: "Bearer " + process.env.OPENAI_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model:
        process.env.OPENAI_DIALOGUE_MODEL ||
        process.env.OPENAI_FEEDBACK_MODEL ||
        "gpt-4.1-mini",
      store: false,
      instructions:
        prompt +
        (persona ? "\n\n[추가 페르소나]\n" + persona : "") +
        "\n\n" +
        voiceBrief(context),
      input:
        "상담자가 방금 한 말: " +
        String(context?.reply || "").slice(0, 2000) +
        "\n\n이 말에 내담자로서 대답하세요. 내담자의 말만 쓰세요.",
    }),
  });
  if (!response.ok)
    throw Error(
      "OpenAI dialogue " +
        response.status +
        " " +
        ((await response.json().catch(() => null))?.error?.message || ""),
    );
  const data = await response.json();
  const text = (
    data.output
      ?.flatMap((i) => i.content || [])
      .filter((p) => p.type === "output_text")
      .map((p) => p.text)
      .join("") || ""
  )
    .trim()
    .replace(/^(내담자|나\(내담자\)|[가-힣]{2,4})\s*[:：]\s*/, "")
    .replace(/^["“]+|["”]+$/g, "");
  if (!text) throw Error("OpenAI empty response");
  return text;
}
// 미시 기술 피드백의 "모범 사례 2 · 슈퍼바이저 피드백"은 Gemini가 만든다.
// 프롬프트는 config/supervisor-example.md 이고 요청마다 새로 읽는다.
async function supervisorExample(context) {
  if (!process.env.GEMINI_API_KEY) return null;
  const prompt =
    (
      await readFile(new URL("./config/supervisor-example.md", import.meta.url), "utf8")
    ).trim() +
    (await feedbackRules()) +
    '\n\n[출력 형식 — 반드시 지킬 것]\nJSON 객체로만 반환한다: {"example":{"scene":"OO(가명, 나이·직업): 그 장면 내담자의 마지막 발화","answer":"그 장면의 모범 상담자 반응","reason":"슈퍼바이저가 건네는 설명 2~3문장"},"emotions":[{"word":"이 모범 장면의 감정 단어","meaning":"그 장면에서의 뜻과 비슷한 감정과의 차이"}]}. emotions는 1~2개.';
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(process.env.GEMINI_MODEL || "gemini-4-hydrogen") +
      ":generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      signal: AbortSignal.timeout(90000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: prompt }] },
        contents: [{ role: "user", parts: [{ text: JSON.stringify(context) }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    },
  );
  if (!response.ok) throw Error("Gemini supervisor " + response.status);
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts
    ?.filter((p) => !p.thought)
    .map((p) => p.text || "")
    .join("")
    .trim();
  const d = JSON.parse(text || "null"),
    str = (v) => typeof v === "string" && v.trim();
  if (!str(d?.example?.answer) || !str(d.example.reason) || !str(d.example.scene))
    throw Error("Gemini supervisor 형식 오류");
  if (isBanmal(d.example.answer)) throw Error("Gemini supervisor 반말: " + d.example.answer);
  return d;
}
// OpenAI 피드백(모범 사례 1 · AI 피드백)과 Gemini 슈퍼바이저 예시(모범 사례 2)를 합친다.
async function microFeedback(context) {
  const [main, sup] = await Promise.all([
    microCall("feedback", context),
    (async () => {
      for (let i = 0; i < 2; i++) {
        try {
          return await supervisorExample(context);
        } catch (e) {
          console.error("슈퍼바이저 예시 재시도 (" + (i + 1) + "/2):", e.message);
        }
      }
      return null;
    })(),
  ]);
  const d = JSON.parse(main);
  d.examples = (Array.isArray(d.examples) ? d.examples : [])
    .slice(0, 1)
    .map((e) => ({ ...e, source: "ai" }));
  if (sup) {
    d.examples.push({ ...sup.example, source: "supervisor" });
    const words = new Set((d.emotions || []).map((e) => e?.word));
    d.emotions = [
      ...(d.emotions || []),
      ...(Array.isArray(sup.emotions) ? sup.emotions : []).filter(
        (e) => e?.word && e?.meaning && !words.has(e.word),
      ),
    ];
  }
  return JSON.stringify(d);
}
// 1회기 가설 피드백 형식 확인.
function checkHypothesis(text) {
  const d = JSON.parse(text),
    str = (v) => typeof v === "string" && v.trim();
  if (
    !str(d.summary) ||
    !str(d?.intake?.good) ||
    !Array.isArray(d.fiveP) ||
    !d.fiveP.every((f) => f && str(f.item) && str(f.comment)) ||
    !str(d?.hypothesis?.strength) ||
    !str(d?.hypothesis?.improve) ||
    !Array.isArray(d.next)
  )
    throw Error("가설 피드백 형식 오류");
  return JSON.stringify(d);
}
// 성별에 맞는 목소리. .env의 OPENAI_VOICE_FEMALE / OPENAI_VOICE_MALE 로 바꿀 수 있다.
const voiceFor = (g) =>
  String(g).includes("남")
    ? process.env.OPENAI_VOICE_MALE || "cedar"
    : process.env.OPENAI_VOICE_FEMALE || "marin";
async function liveCall(sdp, context, client) {
  const persona =
    Number.isInteger(client) && typeof personas[client] === "string"
      ? personas[client].trim()
      : "";
  // 프롬프트는 요청마다 새로 읽으므로 저장만 하면 다음 입장부터 반영된다.
  const prompt = (
    await readFile(new URL("./config/voice-client.md", import.meta.url), "utf8")
  ).trim();
  const data = new FormData();
  data.set("sdp", sdp);
  data.set(
    "session",
    JSON.stringify({
      type: "realtime",
      model: process.env.OPENAI_REALTIME_MODEL || "gpt-realtime",
      instructions:
        prompt +
        (persona ? "\n\n[추가 페르소나]\n" + persona : "") +
        "\n\n" +
        voiceBrief(context),
      audio: {
        input: {
          transcription: { model: "gpt-4o-mini-transcribe", language: "ko" },
        },
        output: { voice: voiceFor(context?.gender) },
      },
    }),
  );
  const response = await fetch("https://api.openai.com/v1/realtime/calls", {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.OPENAI_API_KEY },
    body: data,
    signal: AbortSignal.timeout(45000),
  });
  if (!response.ok)
    throw Error(
      "OpenAI voice " + response.status + " " + (await response.text()).slice(0, 300),
    );
  return response.text();
}
const server = http.createServer(async (req, res) => {
  try {
    const user = identity(req);
    if (!user) {
      res.setHeader(
        "WWW-Authenticate",
        'Basic realm="Sangdam Gongbang", charset="UTF-8"',
      );
      return send(res, 401, { error: "로그인이 필요합니다." });
    }
    const url = new URL(req.url, "http://localhost"),
      path = url.pathname;
    if (path === "/api/state" && req.method === "GET")
      return send(res, 200, {
        user,
        gemini: !!process.env.GEMINI_API_KEY,
        live: !!process.env.OPENAI_API_KEY,
      });
    if (path.startsWith("/api/")) {
      if (req.method !== "POST")
        return send(res, 405, { error: "POST required" });
      if (
        !req.headers.origin ||
        new URL(req.headers.origin).host !== req.headers.host
      )
        return send(res, 403, { error: "Invalid origin" });
      const b = await body(req);
      if (
        path === "/api/voice" &&
        process.env.OPENAI_API_KEY &&
        typeof b.sdp === "string"
      )
        return send(
          res,
          200,
          await liveCall(b.sdp, b.context, b.client),
          "application/sdp",
        );
      if (
        path === "/api/micro" &&
        process.env.OPENAI_API_KEY &&
        Object.hasOwn(microFormat, b.kind)
      )
        return send(res, 200, {
          text:
            b.kind === "clients"
              ? await withRetry("clients", b.context, (t) =>
                  toTurns(JSON.parse(t)),
                )
              : b.kind === "case"
                ? await withRetry("case", b.context, checkCase)
                : b.kind === "hypothesis"
                  ? await withRetry("hypothesis", b.context, checkHypothesis)
                  : b.kind === "feedback"
                    ? await microFeedback(b.context)
                    : await microCall(b.kind, b.context),
        });
      if (
        path === "/api/dialogue" &&
        process.env.OPENAI_API_KEY &&
        typeof b.context?.reply === "string" &&
        b.context.reply.trim()
      )
        return send(res, 200, {
          text: await textClient(b.context, b.client),
        });
      if (
        path === "/api/practice" &&
        Object.hasOwn(prompts, b.kind) &&
        b.kind !== "voice"
      ) {
        if (b.kind === "theory" && process.env.OPENAI_API_KEY)
          return send(res, 200, { text: await reviewCaseRetry(b.context) });
        if (process.env.GEMINI_API_KEY)
          return send(res, 200, { text: await gemini(b.kind, b.context) });
      }
      return send(res, 503, { error: "API 키 및 요청 종류를 확인하세요." });
    }
    if (req.method !== "GET" && req.method !== "HEAD")
      return send(res, 405, { error: "GET required" });
    const file = resolve(
      root,
      "." + (path === "/" ? "/index.html" : decodeURIComponent(path)),
    );
    if (!file.startsWith(resolve(root) + sep) || !(await stat(file)).isFile())
      return send(res, 404, { error: "Not found" });
    res.writeHead(200, {
      "Content-Type": mime[extname(file)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") res.end();
    else
      createReadStream(file)
        .on("error", () => res.destroy())
        .pipe(res);
  } catch (e) {
    if (e.code === "ENOENT" || e.code === "ENOTDIR")
      return send(res, 404, { error: "파일이 없습니다." });
    if (e instanceof SyntaxError || e.message === "SIZE")
      return send(res, 400, { error: "요청 형식이나 길이를 확인하세요." });
    console.error("Request failed:", e.message);
    send(res, 502, {
      error: "서버 터미널의 상태 코드와 API 키·모델 권한을 확인하세요.",
    });
  }
});
const port = Number(process.env.PORT || 3000);
server.listen(port, protectedMode ? "0.0.0.0" : "127.0.0.1", () =>
  console.log("상담공방 실행 중: http://localhost:" + port),
);
