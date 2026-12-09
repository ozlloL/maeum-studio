(() => {
  "use strict";
  const skills = [
    [
      "감정 반영",
      "감정을 알아차리고 비추기",
      "#f9dfda",
      "heart",
      ["감정을 구체적으로 짚었나요?", "단정하지 않고 확인했나요?"],
      [
        [
          "공들인 발표가 끝났는데 아무도 별말이 없었어요. 괜히 준비했나 싶어요.",
          "기대했던 반응이 없어서 허전하고 서운하셨을까요?",
          "서운함 · 허탈함",
        ],
        [
          "친구가 답장을 안 해서 계속 휴대폰만 봐요.",
          "답을 기다리는 동안 불안하고 초조하셨겠어요.",
          "불안 · 초조함",
        ],
        [
          "합격 소식을 듣고도 부모님께 바로 말하고 싶지 않았어요.",
          "기쁘면서도 부모님의 반응이 한편으로 부담스러웠을까요?",
          "기쁨 · 부담감",
        ],
      ],
    ],
    [
      "재진술",
      "내담자의 말을 다시 담기",
      "#f4e6c9",
      "chat",
      ["핵심 의미를 유지했나요?", "내담자의 말을 간결하게 바꿔 말했나요?"],
      [
        [
          "팀 과제에서 자꾸 제가 마무리해요. 그냥 제가 하는 게 빠르니까요.",
          "일을 빨리 끝내려고 마무리를 혼자 맡게 되시는군요.",
          "부담감",
        ],
        [
          "퇴근하면 연락을 다 꺼요. 그때만 제 시간 같아요.",
          "연락을 끊고 나서야 시간을 스스로 쓴다고 느끼시는군요.",
          "안도감",
        ],
        [
          "누가 칭찬해도 운이 좋았다고 생각해요.",
          "잘했다는 말을 들을 때 성과를 운으로 돌리시는군요.",
          "어색함",
        ],
      ],
    ],
    [
      "개방형 질문",
      "이야기를 넓히는 질문",
      "#dfece6",
      "question",
      ["자유롭게 답할 수 있나요?", "한 번에 한 가지를 물었나요?"],
      [
        [
          "요즘은 학교에 가기 전부터 지쳐요.",
          "학교에 가기 전에는 어떤 일들이 마음에 떠오르나요?",
          "지침",
        ],
        [
          "회의 때 제 생각을 말하려다가 매번 멈춰요.",
          "말을 멈추는 그 순간 어떤 생각이 스쳐 가나요?",
          "망설임",
        ],
        [
          "이사하고 나서 주말이 너무 길게 느껴져요.",
          "요즘 주말을 어떻게 보내시는지 들려주실래요?",
          "외로움",
        ],
      ],
    ],
    [
      "명료화",
      "모호한 의미를 또렷하게",
      "#e7e0f1",
      "lens",
      ["모호한 표현을 하나 짚었나요?", "의미를 내담자에게 확인했나요?"],
      [
        [
          "그냥 요즘 다 애매해요. 어디에도 제 자리가 없어요.",
          "‘제 자리가 없다’는 말은 어떤 순간을 떠올리며 하신 걸까요?",
          "막막함",
        ],
        [
          "아버지랑 있으면 제가 작아지는 것 같아요.",
          "‘작아진다’는 느낌이 어떻게 나타나는지 들려주실 수 있나요?",
          "위축감",
        ],
        [
          "그 친구는 항상 선을 넘어요.",
          "‘선을 넘었다’고 느끼신 최근 장면이 있을까요?",
          "불편함",
        ],
      ],
    ],
    [
      "요약",
      "흩어진 이야기를 한데 모으기",
      "#dfe8f2",
      "notes",
      ["중요한 사건과 감정을 연결했나요?", "내가 이해한 내용을 확인했나요?"],
      [
        [
          "옮긴 부서는 일이 재미있어요. 그런데 매일 늦게까지 일하고 집에선 말할 힘도 없어요.",
          "새 일이 흥미로운 한편 늦은 퇴근이 이어져 집에서는 기운이 없으시군요. 제가 잘 이해했나요?",
          "흥미 · 피로",
        ],
        [
          "엄마를 도와드리고 싶어요. 그런데 주말 약속도 여러 번 취소했어요. 이제 연락이 오면 망설여져요.",
          "도와드리고 싶은 마음과 내 시간을 지키고 싶은 마음이 겹쳐 연락을 망설이시는군요.",
          "미안함 · 답답함",
        ],
        [
          "운동을 시작하니 잠은 잘 와요. 친구도 만났고요. 다만 꾸준히 갈 자신은 없어요.",
          "운동이 수면과 만남에 도움이 됐고, 지금은 계속할 수 있을지가 걱정되시는군요.",
          "반가움 · 걱정",
        ],
      ],
    ],
  ];
  const people = [
    [
      "한서윤",
      "22세 · 대학생",
      "진로 선택의 불안",
      "지원서를 열기만 하면 다른 사람들보다 뒤처진 기분이에요.",
      "채용 공고를 본 뒤 준비를 미루고 있다. 동아리 선배와는 편하게 대화한다.",
      "선배에게 한 번 물어봤어요. 그래도 제 선택에 자신은 없어요.",
    ],
    [
      "이도현",
      "29세 · 직장인",
      "직장에서의 부담",
      "일을 더 맡아 달라고 하면 거절을 못 하겠어요.",
      "팀 이동 이후 야근이 늘었다. 점심시간에 동료와 산책할 때에는 마음이 편하다.",
      "지난주에는 부탁을 바로 받아들이지 않고 생각할 시간을 달라고 했어요.",
    ],
    [
      "정유진",
      "34세 · 프리랜서",
      "관계 속 거리감",
      "먼저 연락하는 사람이 늘 저인 것 같아요.",
      "친한 친구의 이사 이후 만남이 뜸해졌다. 그림을 그리며 생각을 정리한다.",
      "친구에게 서운했다고 말하려다가 메시지를 지웠어요.",
    ],
    [
      "박민재",
      "41세 · 회사원",
      "돌봄과 나의 시간",
      "가족을 챙기다 보면 제 하루는 사라져요.",
      "최근 가족 돌봄과 업무 일정이 겹쳤다. 형제가 일부 일을 나누자고 제안했다.",
      "동생에게 하루를 부탁했는데 쉬면서도 마음이 불편했어요.",
    ],
    [
      "최하린",
      "26세 · 취업준비생",
      "비교와 자신감",
      "친구들 소식을 보면 저만 멈춰 있는 것 같아요.",
      "면접 이후 SNS를 보는 시간이 늘었다. 스터디 모임에서는 자신의 의견을 잘 표현한다.",
      "스터디에서는 말이 잘 나와요. 그런데 면접장에서는 또 작아져요.",
    ],
  ];
  // 이론 렌즈는 public/theories.json 에서 읽는다 (init에서 채움).
  let theories = [],
    lenses = [];
  const px = {
    heart: [
      "01100110",
      "12211221",
      "12222221",
      "01222210",
      "00122100",
      "00011000",
    ],
    chat: [
      "01111110",
      "12222221",
      "12322231",
      "12222221",
      "01111110",
      "01000000",
    ],
    question: [
      "01111110",
      "12233221",
      "12222321",
      "12223221",
      "12222221",
      "12223221",
      "01111110",
      "00110000",
    ],
    lens: [
      "001110000",
      "012221000",
      "122222100",
      "122322100",
      "012221000",
      "001111000",
      "000001100",
      "000000110",
    ],
    notes: [
      "01111110",
      "12333321",
      "12222221",
      "12333221",
      "12222221",
      "12333321",
      "01111110",
    ],
    house: [
      "000110000",
      "001221000",
      "012222100",
      "122222210",
      "001331000",
      "001331000",
      "001111000",
    ],
    book: ["111101111", "122212221", "123212321", "122212221", "111111111"],
  };
  function icon(name, color = "#c77870", size = 32) {
    const p = px[name] || px.book;
    let rect = "";
    p.forEach((r, y) =>
      [...r].forEach((n, x) => {
        if (n !== "0")
          rect +=
            '<rect x="' +
            x +
            '" y="' +
            y +
            '" width="1" height="1" fill="' +
            { 1: "#50443d", 2: color, 3: "#fff5db" }[n] +
            '"/>';
      }),
    );
    return (
      '<svg aria-hidden="true" class="pix" style="width:' +
      size +
      "px;height:" +
      size +
      'px" viewBox="-1 -1 ' +
      (p[0].length + 2) +
      " " +
      (p.length + 2) +
      '" shape-rendering="crispEdges">' +
      rect +
      "</svg>"
    );
  }
  const colors = ["#e58b8d", "#edbc6f", "#8ab8a2", "#ab94c1", "#94b5cf"];
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  let justFinished = false;
  let key = "maeum-independent-v1",
    saved,
    screen = "home",
    si = 0,
    ex = 0,
    ci = 0,
    stage = "",
    checks = [],
    voice = null,
    mic = null,
    channel = null,
    audio = null,
    requestId = 0,
    connected = { gemini: false, live: false },
    genFailed = new Set(),
    freshClients = false,
    topics = {},
    working = false;
  function read() {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch {
      return {};
    }
  }
  function save() {
    localStorage.setItem(key, JSON.stringify(saved));
  }
  // 아카이브: 피드백을 받거나 회기를 마칠 때마다 그 순간의 기록을 따로 쌓아 둔다.
  // 새 내담자 세트를 만들거나 사례를 다시 시작해 원본이 바뀌어도 아카이브는 남는다.
  function archive(entry) {
    saved.archive ??= [];
    saved.archive.push({ ...entry, at: Date.now() });
    save();
  }
  saved = read();
  // 픽셀 이미지 성별: person0·2·4 = 여성, person1·3 = 남성.
  const faces = { 여: [0, 2, 4], 남: [1, 3] };
  const genderOf = (g, fallback) =>
    String(g || "").includes("남")
      ? "남"
      : String(g || "").includes("여")
        ? "여"
        : fallback;
  // 사례 개념화 자리 i의 이미지 번호 (생성된 내담자는 성별에 맞춰 정해 둔 번호).
  const caseImg = (i) => saved.cases?.[i]?.img ?? i;
  // 성별에 맞는 이미지 중 다른 자리에서 덜 쓰인 것을 고른다.
  function pickCaseImg(gender, slot) {
    const list = faces[genderOf(gender, "여")],
      used = Object.entries(saved.cases || {})
        .filter(([k, c]) => +k !== slot && c.generated && c.img != null)
        .map(([, c]) => c.img);
    const count = (n) => used.filter((u) => u === n).length;
    const least = Math.min(...list.map(count));
    const options = list.filter((n) => count(n) === least);
    return options[Math.floor(Math.random() * options.length)];
  }
  // 새 내담자 세트로 바뀌어도 진행도(15개 중 몇 개)가 유지되도록 완료 기록을 따로 남긴다.
  const slotDone = (i, j) =>
    !!(saved.microDone?.[i + "-" + j] || saved.micro?.[i + "-" + j]?.done);
  const done = () =>
    skills.reduce(
      (a, s, i) => a + [0, 1, 2].filter((j) => slotDone(i, j)).length,
      0,
    );
  const sessions = () =>
    Object.values(saved.cases || {}).reduce((a, b) => a + (b.finished || 0), 0);
  function item() {
    saved.micro ??= {};
    return (saved.micro[si + "-" + ex] ??= {
      draft: "",
      revision: "",
      checks: [],
    });
  }
  function client() {
    saved.cases ??= {};
    return (saved.cases[ci] ??= {
      finished: 0,
      step: "intake",
      chat: [],
      p: [],
      history: [],
    });
  }
  function shell(body) {
    const root = document.querySelector("#studio");
    root.innerHTML =
      '<header><nav class="nav"><button class="brand" data-go="home">' +
      icon("house", "#d98578", 36) +
      "상담공방</button>" +
      [
        ["home", "나의 상담실"],
        ["skills", "미시 기술"],
        ["cases", "사례 개념화"],
      ]
        .map(
          ([k, t]) =>
            '<button class="navitem ' +
            (screen === k ||
            (screen === "micro" && k === "skills") ||
            (screen === "client" && k === "cases")
              ? "active"
              : "") +
            '" data-go="' +
            k +
            '">' +
            t +
            "</button>",
        )
        .join("") +
      '<button class="user navitem' +
      (screen === "archive" ? " active" : "") +
      '" data-go="archive" title="나의 수련 기록 보기"><img src="/trainee.png" alt="">수련생</button></nav></header><main>' +
      body +
      "</main>";
    root
      .querySelectorAll("[data-go]")
      .forEach((b) => (b.onclick = () => go(b.dataset.go)));
  }
  function go(s) {
    endVoice();
    requestId++;
    working = false;
    screen = s;
    render();
    scrollTo(0, 0);
  }
  const bar = (t) =>
    '<div class="bar"><span>▣</span> ' +
    t +
    '<span class="controls" aria-hidden="true">─ □ ×</span></div>';
  function section(title, en, sub, content, type) {
    return (
      '<section class="section ' +
      (type || "") +
      '"><div class="sectiontitle">' +
      icon(
        en === "MICRO SKILLS" ? "chat" : "book",
        en === "MICRO SKILLS" ? "#d29483" : "#92ac96",
        25,
      ) +
      "<h2>" +
      title +
      '</h2><span class="en">' +
      en +
      '</span></div><p class="desc">' +
      sub +
      '</p><div class="cards">' +
      content +
      "</div></section>"
    );
  }
  function skillCards() {
    return section(
      "미시 기술 연습",
      "MICRO SKILLS",
      "오늘 연습하고 싶은 상담 기술을 골라보세요.",
      skills
        .map(
          (s, i) =>
            '<button class="card" style="--pastel:' +
            s[2] +
            '" data-s="' +
            i +
            '"><div class="cardtop">' +
            icon(s[3], colors[i], 39) +
            '<span class="num">' +
            [0, 1, 2].filter((j) => slotDone(i, j)).length +
            " / 3</span></div><h3>" +
            s[0] +
            "</h3><p>" +
            s[1] +
            "</p></button>",
        )
        .join(""),
    );
  }
  function caseCards() {
    return section(
      "사례 개념화",
      "CASE PRACTICE",
      "다섯 명의 가상 내담자 중 한 사람을 만나, 세 번의 상담을 이어가세요.",
      people
        .map((base, i) => {
          const g = saved.cases?.[i]?.generated;
          // OpenAI로 만들 자리인데 아직 만나지 않았다면 자리표시만 보여 준다.
          if (connected.live && !g)
            return (
              '<button class="case" data-c="' +
              i +
              '" style="--pastel:' +
              skills[i][2] +
              '"><span class="avatar avatar-new">?</span><span><strong>새 내담자</strong><small>아직 만나지 않았어요<br>누르면 접수 기록이 만들어져요</small></span></button>'
            );
          const p = g?.profile || base;
          return (
            '<button class="case" data-c="' +
            i +
            '" style="--pastel:' +
            skills[i][2] +
            '"><img class="avatar" src="/person' +
            caseImg(i) +
            '.png" alt=""><span><strong>' +
            esc(p[0]) +
            "</strong><small>" +
            esc(p[1]) +
            "<br>" +
            esc(p[2]) +
            "</small></span></button>"
          );
        })
        .join(""),
      "cases-index",
    );
  }
  function progress(label, n, total, unit) {
    return (
      '<div class="progressrow"><div class="row"><span>' +
      label +
      "</span><span>" +
      n +
      " / " +
      total +
      unit +
      '</span></div><div class="track"><i style="width:' +
      (n / total) * 100 +
      '%"></i></div></div>'
    );
  }
  function home() {
    shell(
      (screen === "home"
        ? '<div class="hero-grid"><div class="window">' +
          bar("나의 미니룸") +
          '<div class="hero"><img class="hero-art" src="/room.png" alt="산호색 소파와 초록 안락의자가 마주 보는 작은 상담실"><div class="hero-copy"><span class="smalltag">✦ 나의 연습 공간</span><h1>나의 상담실</h1><p>어서 오세요, 수련생님.<br>오늘은 어떤 상담 연습을 해볼까요?</p></div></div></div><aside class="diary"><div class="note-title"><div><span class="eyebrow">TRAINING NOTE</span><h2>나의 수련 노트</h2></div>' +
          icon("notes", "#d9c59b", 30) +
          "</div>" +
          progress("미시 기술", done(), 15, "개") +
          progress("상담 회기", sessions(), 15, "회") +
          '<div class="recent">최근 연습　' +
          esc(saved.recent || "아직 시작한 연습이 없어요.") +
          "</div></aside></div>"
        : "") +
        (screen !== "cases" ? skillCards() : "") +
        (screen !== "skills" ? caseCards() : "") +
        "<footer>✦　상담공방　✦</footer>",
    );
    document.querySelectorAll("[data-s]").forEach(
      (b) =>
        (b.onclick = () => {
          si = +b.dataset.s;
          stage = "pick";
          freshClients = true;
          go("micro");
        }),
    );
    document.querySelectorAll("[data-c]").forEach(
      (b) =>
        (b.onclick = () => {
          ci = +b.dataset.c;
          justFinished = false;
          go("client");
        }),
    );
  }
  const btn = (id, t, secondary = false) =>
    '<button class="' +
    (secondary ? "secondary" : "primary") +
    '" id="' +
    id +
    '">' +
    t +
    "</button>";
  const field = (id, value, ph) =>
    '<textarea id="' +
    id +
    '" aria-label="' +
    ph +
    '" placeholder="' +
    ph +
    '">' +
    esc(value) +
    "</textarea>";
  function frame(title, content, parent) {
    shell(
      '<button class="back" data-go="' +
        parent +
        '">‹ ' +
        (parent === "cases" ? "내담자 목록" : "기술 목록") +
        '</button><section class="panel">' +
        bar(title) +
        '<div class="inside">' +
        content +
        '<p class="status" role="status" id="msg"></p></div></section>',
    );
  }
  const el = (id) => document.getElementById(id),
    on = (id, fn) => {
      if (el(id)) el(id).onclick = fn;
    };
  function watch(id, obj, prop) {
    if (el(id))
      el(id).oninput = (e) => {
        obj[prop] = e.target.value;
        save();
      };
  }
  function msg(t) {
    if (el("msg")) el("msg").textContent = t;
  }
  async function ask(kind, context) {
    const r = await fetch("/api/practice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, context }),
    });
    if (!r.ok)
      throw Error(
        "AI 연결에 실패했어요. 입력한 내용은 저장되어 있어요. 다시 시도해 주세요.",
      );
    return (await r.json()).text;
  }
  // 미시 기술 전용 OpenAI 호출 (서버의 config/micro-clients.md, micro-feedback.md 프롬프트 사용)
  async function askMicro(kind, context) {
    const r = await fetch("/api/micro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, context }),
    });
    if (!r.ok)
      throw Error(
        "AI 연결에 실패했어요. 입력한 내용은 저장되어 있어요. 다시 시도해 주세요.",
      );
    return jsonReply((await r.json()).text);
  }
  // 1·3회기 문자 대화: OpenAI 내담자 응답 (서버의 config/text-client.md 프롬프트 사용)
  async function askDialogue(context) {
    const r = await fetch("/api/dialogue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client: ci, context }),
    });
    if (!r.ok)
      throw Error(
        "내담자 응답을 받지 못했어요. 보낸 말은 입력창에 남겨 두었어요. 다시 보내 주세요.",
      );
    const text = (await r.json()).text;
    if (typeof text !== "string" || !text.trim())
      throw Error("내담자 응답이 비어 있어요. 다시 보내 주세요.");
    return text.trim();
  }
  function validClients(d) {
    const str = (v) => typeof v === "string" && v.trim();
    return (
      d &&
      Array.isArray(d.clients) &&
      d.clients.length === 3 &&
      d.clients.every(
        (c) =>
          c &&
          str(c.name) &&
          str(c.profile) &&
          str(c.topic) &&
          Array.isArray(c.turns) &&
          c.turns.length === 3 &&
          c.turns.every(str),
      )
    );
  }
  async function task(fn) {
    if (working) return;
    working = true;
    const stamp = requestId;
    msg("응답을 기다리고 있어요…");
    try {
      await fn(() => stamp === requestId);
    } catch (e) {
      if (stamp === requestId) msg(e.message);
    } finally {
      if (stamp === requestId) working = false;
    }
  }
  const scenes = [
    [
      [
        "발표 준비 때문에 어제도 늦게 잤어요.",
        "오랜 시간을 들인 발표였군요.",
        "준비한 만큼 누군가 알아봐 주길 바라셨나 봐요. 반응이 조용해서 어떤 마음이 드셨어요?",
      ],
      [
        "친구에게 하고 싶은 말을 어렵게 보냈어요.",
        "마음을 담아 보낸 메시지였군요.",
        "답이 오지 않는 시간이 길어지면서 마음이 조마조마하신 걸까요?",
      ],
      [
        "결과 발표가 오늘이었어요.",
        "기다리던 결과를 확인하셨군요.",
        "좋은 소식인데도 부모님께 전하려니 마음이 복잡하신가 봐요.",
      ],
    ],
    [
      [
        "이번에도 조별 발표 자료를 제가 냈어요.",
        "마지막 제출까지 맡으셨군요.",
        "다른 사람에게 맡겨 기다리기보다 직접 끝내는 편을 택하시는군요.",
      ],
      [
        "집에 와서도 업무 단체방에 알림이 떠요.",
        "퇴근 뒤에도 회사 연락이 이어지는군요.",
        "휴대폰 알림을 꺼야 비로소 하루 중 내 시간이 시작되는 느낌이시군요.",
      ],
      [
        "지난주에 팀장님이 제 보고서를 칭찬했어요.",
        "그 말을 들었을 때 어떤 생각이 들었나요?",
        "칭찬을 받아도 내 능력 덕분이라고 받아들이기는 어려우시군요.",
      ],
    ],
    [
      [
        "이번 학기엔 아침마다 준비가 오래 걸려요.",
        "등교를 준비하는 시간이 달라졌군요.",
        "가장 최근에 그 지침을 느꼈던 아침은 어땠나요?",
      ],
      [
        "일대일로는 잘 말하는데 회의만 가면 달라요.",
        "여럿이 함께 있을 때 다른 경험을 하시는군요.",
        "최근 회의에서 말하려다 멈췄던 장면을 들려주실래요?",
      ],
      [
        "혼자 살기 시작한 지 한 달 됐어요.",
        "새로운 곳에서 지내고 계시군요.",
        "주말이 길게 느껴질 때 가장 떠오르는 건 무엇인가요?",
      ],
    ],
    [
      [
        "예전처럼 모임에 가도 잘 어울리지 못해요.",
        "사람들과 있어도 무언가 달라진 느낌이군요.",
        "“애매하다”는 느낌이 가장 뚜렷했던 장면은 언제였나요?",
      ],
      [
        "아버지 앞에서는 말을 자꾸 삼켜요.",
        "하고 싶은 말을 꺼내기가 어려우시군요.",
        "“작아진다”는 게 말을 삼키는 것과 어떻게 이어지나요?",
      ],
      [
        "친구를 만나고 오면 찜찜할 때가 있어요.",
        "최근에 특히 기억나는 일이 있나요?",
        "말씀하신 “선”은 친구가 어떤 행동을 했을 때 느끼는 경계인가요?",
      ],
    ],
    [
      [
        "부서를 옮긴 뒤로 생활이 많이 달라졌어요.",
        "일과 집에서 어떤 변화가 있었나요?",
        "일에서는 즐거움을 찾았지만, 퇴근 후에는 대화할 여력도 적어졌다는 말씀이시죠?",
      ],
      [
        "주말에 엄마 전화가 오면 예전과 달라요.",
        "전화를 받기 전 어떤 생각이 드나요?",
        "엄마를 챙기고 싶지만 약속을 포기하는 날이 쌓여 선뜻 전화를 받기 어려워졌군요. 맞을까요?",
      ],
      [
        "생활을 바꿔보려고 이번 달부터 운동해요.",
        "시작한 뒤 어떤 변화를 느꼈나요?",
        "잠과 사람 만나는 일에는 좋은 변화가 있었고, 앞으로의 과제는 이 생활을 이어가는 것이군요. 맞나요?",
      ],
    ],
  ];
  const nuance = {
    서운함: "기대하던 관심이나 반응을 받지 못해 아쉬운 마음",
    허탈함: "힘을 쏟은 뒤 마음이 텅 빈 듯한 느낌",
    불안: "앞일을 알기 어려워 마음이 놓이지 않는 느낌",
    초조함: "기다리는 동안 마음이 급해지고 가만히 있기 어려운 느낌",
    기쁨: "바라던 일이 이루어져 즐거운 마음",
    부담감: "요구나 기대가 무겁게 느껴지는 마음",
    안도감: "긴장이 풀리며 마음이 놓이는 느낌",
    어색함: "익숙하지 않아 자연스럽게 받아들이기 어려운 느낌",
    지침: "몸이나 마음의 기운이 소진된 느낌",
    망설임: "행동을 앞두고 마음을 정하기 어려운 상태",
    외로움: "함께하고 싶은 연결이 부족하다고 느끼는 마음",
    막막함: "무엇부터 해야 할지 길이 보이지 않는 느낌",
    위축감: "상대 앞에서 자신이 작아지는 듯한 느낌",
    불편함: "상대의 행동이나 상황이 마음에 걸리는 느낌",
    흥미: "더 알고 관여하고 싶은 마음",
    피로: "활동 뒤 기운이 떨어지고 쉬고 싶은 느낌",
    미안함: "상대에게 충분히 해 주지 못했다고 느끼는 마음",
    답답함: "원하는 대로 말하거나 움직일 수 없어 막힌 느낌",
    반가움: "좋은 변화나 만남이 기꺼운 마음",
    걱정: "앞으로 어려움이 생길지 생각하며 마음을 쓰는 상태",
  };
  const techniqueTips = [
    "상황을 되풀이한 부분과 감정을 짚은 부분을 구분해 보세요.",
    "원래 의미를 살리면서 상담자의 말로 간결하게 바꿔 보세요.",
    "내담자가 경험을 자기 말로 풀어낼 질문을 한 번에 하나 건네 보세요.",
    "마지막 발화에서 모호한 표현 하나를 골라 그 뜻을 확인해 보세요.",
    "여러 이야기에서 중요한 변화와 남은 어려움을 연결해 보세요.",
  ];
  const why = [
    "내담자의 상황과 그때 느꼈을 감정을 연결한 표현이에요.",
    "내담자가 전한 핵심을 짧게 되짚는 표현이에요.",
    "내담자가 자신의 경험을 구체적으로 이야기할 여지를 열어줘요.",
    "내담자가 쓴 표현의 의미를 직접 설명하도록 도와줘요.",
    "서로 다른 경험을 연결하고 이해한 내용이 맞는지 확인해요.",
  ];
  function localReview(x, s, v, scene) {
    const others = [0, 1, 2].filter((j) => j !== ex).map((j) => s[5][j]);
    const response = x.revision.trim(),
      quote =
        "“" + response.slice(0, 60) + (response.length > 60 ? "…" : "") + "”";
    const changes =
      response === x.draft.trim()
        ? "초안의 표현을 그대로 사용했어요."
        : "초안에서 표현을 다시 다듬었어요.";
    const questions = (response.match(/[?？]/g) || []).length;
    let note = techniqueTips[si];
    if (questions > 1)
      note =
        "물음표가 " +
        questions +
        "개 있어요. 내담자가 먼저 답하면 좋을 질문 하나를 남겨 보세요.";
    else if (si === 2 && /어떤|어떻게|무엇|들려/.test(response))
      note =
        "경험을 풀어 말하도록 초대하는 표현이 들어 있어요. 질문의 초점이 마지막 발화와 이어지는지 확인해 보세요.";
    else if (
      si === 0 &&
      v[2].split(" · ").some((t) => response.includes(t.slice(0, 2)))
    )
      note =
        "장면과 관련된 감정 표현을 담았어요. 내담자가 다른 감정도 말할 수 있게 확인하는 어조로 마무리해 보세요.";
    else if (si === 1 && /군요|거네요|말씀|시네요/.test(response))
      note =
        "내담자의 말을 되돌려 주는 어미로 마무리했어요. 그 앞에 담긴 의미가 내담자가 실제로 한 말과 일치하는지 비교해 보세요.";
    else if (si === 3 && /뜻|의미|장면|순간|말은/.test(response))
      note =
        "표현의 뜻이나 구체적인 장면을 묻고 있어요. 어떤 말을 더 알고 싶은지 내담자의 표현을 그대로 짚어 주면 초점이 선명해져요.";
    else if (si === 4 && /맞|이해/.test(response))
      note =
        "이해한 내용을 확인하는 표현이 들어 있어요. 요약에 사건과 감정이 함께 담겼는지도 살펴보세요.";
    return {
      summary:
        changes +
        " " +
        quote +
        "에서 " +
        s[0] +
        "을 연습할 때는 다음 점을 살펴보세요. " +
        note,
      // 지금 장면의 정답은 주지 않는다: 같은 기술의 다른 축어록 두 개를 모범 답안으로 보여 준다.
      examples: others.map((o, k) => ({
        scene: "다른 내담자: " + o[0],
        answer: o[1],
        reason: k ? "따라 해 볼 점: " + techniqueTips[si] : why[si],
      })),
      emotions: others[0][2]
        .split(" · ")
        .map((word) => ({ word, meaning: nuance[word] })),
    };
  }
  function validReview(r) {
    const str = (v) => typeof v === "string" && v.trim();
    return (
      r &&
      str(r.summary) &&
      Array.isArray(r.examples) &&
      // 슈퍼바이저 예시(Gemini)를 받지 못하면 AI 예시 하나만 올 수 있다.
      r.examples.length >= 1 &&
      r.examples.length <= 2 &&
      r.examples.every((e) => e && str(e.answer) && str(e.reason)) &&
      Array.isArray(r.emotions) &&
      r.emotions.length > 0 &&
      r.emotions.every((e) => e && str(e.word) && str(e.meaning)) &&
      // 항목별 점검은 OpenAI 피드백에만 있다. 있으면 형식을 확인한다.
      (r.checks === undefined ||
        (Array.isArray(r.checks) &&
          r.checks.every(
            (c) => c && str(c.item) && str(c.result) && str(c.comment),
          )))
    );
  }
  function jsonReply(text) {
    try {
      return JSON.parse(text);
    } catch {
      throw Error("응답 형식을 읽을 수 없어요. 다시 시도해 주세요.");
    }
  }
  function feedbackView(r, x, sk) {
    return (
      "<h3>" +
      (x.direct ? "내가 제출한 초안" : "나의 수정안") +
      '</h3><p class="soft">' +
      esc(x.revision) +
      '</p><section class="review-part"><span class="smalltag">' +
      (x.ai && x.review ? "AI 피드백" : "기준별 연습 피드백") +
      "</span><h3>" +
      (x.direct ? "초안 총평" : "수정안 총평") +
      "</h3><p>" +
      esc(r.summary) +
      "</p></section>" +
      (r.checks?.length
        ? '<section class="review-part"><h3>체크리스트 항목별 점검</h3><ul class="check-review">' +
          r.checks
            .map((c) => {
              const k = c.result.includes("부분")
                  ? "part"
                  : c.result.includes("미")
                  ? "miss"
                  : "ok",
                mine = (x.checks || []).some(
                  (i) => skills[sk ?? si][4][i] === c.item,
                );
              return (
                '<li class="' +
                k +
                '"><span class="mark">' +
                { ok: "✓", part: "△", miss: "✗" }[k] +
                "</span><div><b>" +
                esc(c.item) +
                '</b> <span class="verdict">' +
                esc(c.result) +
                "</span>" +
                (mine ? '<span class="mine">내가 체크함</span>' : "") +
                "<p>" +
                esc(c.comment) +
                "</p></div></li>"
              );
            })
            .join("") +
          "</ul></section>"
        : "") +
      '<section class="review-part"><h3>다른 장면의 모범 답안</h3><p class="muted">같은 기술을 다른 내담자에게 쓴 예예요. 무엇이 잘됐는지 살펴보고, 내 장면에는 어떻게 옮길지 직접 써 보세요.</p>' +
      r.examples
        .map(
          (e, i) =>
            '<div class="sample' +
            (e.source ? " from-" + esc(e.source) : "") +
            '"><b>모범 사례 ' +
            (i + 1) +
            // 모범 사례 1은 OpenAI(AI 피드백), 2는 Gemini(슈퍼바이저 피드백)가 만든다.
            (e.source === "ai"
              ? ' <span class="sample-src">AI 피드백</span>'
              : e.source === "supervisor"
                ? ' <span class="sample-src">슈퍼바이저 피드백</span>'
                : "") +
            "</b>" +
            (e.scene ? '<p class="sample-scene">' + esc(e.scene) + "</p>" : "") +
            "<p>“" +
            esc(e.answer) +
            "”</p><small>" +
            esc(e.reason) +
            "</small></div>",
        )
        .join("") +
      '</section><section class="review-part"><h3>모범 장면의 감정 단어</h3><p class="muted">단어를 눌러 뜻을 살펴보세요.</p><div class="word-row">' +
      r.emotions
        .map(
          (e) =>
            "<details><summary>" +
            esc(e.word) +
            "</summary><p>" +
            esc(e.meaning) +
            "</p></details>",
        )
        .join("") +
      "</div></section>"
    );
  }

  // 같은 기술의 다른 축어록과 카테고리가 겹치지 않게 주제 하나를 무작위로 고른다.
  function pickTopic(skillIndex) {
    const all = Object.entries(topics).flatMap(([category, list]) =>
      list.map((topic) => ({ category, topic })),
    );
    if (!all.length) return null;
    const used = Object.entries(saved.micro || {})
      .filter(([id, m]) => id.startsWith(skillIndex + "-") && m.topic)
      .map(([, m]) => m.topic.category);
    const fresh = all.filter((t) => !used.includes(t.category));
    const pool = fresh.length ? fresh : all;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function micro() {
    const s = skills[si];
    if (stage === "pick") {
      const set = saved.microSets?.[si],
        failId = "clients-" + si,
        // 쓰다 만 초안이 있으면 그 세트를 지켜 준다.
        busy = [0, 1, 2].some((j) => {
          const m = saved.micro?.[si + "-" + j];
          return m && !m.done && (m.draft || "").trim();
        }),
        loading =
          connected.live &&
          !genFailed.has(failId) &&
          (!set || (freshClients && !busy));
      freshClients = false;
      const cards = loading
        ? [0, 1, 2]
            .map(
              () =>
                '<div class="talk-pick loading"><span class="talk-bubble">…</span><span class="talk-person ghost"></span><span class="talk-foot"><b>새 내담자</b><em>오는 중</em></span></div>',
            )
            .join("")
        : [0, 1, 2]
            .map((j) => {
              const c = set?.clients[j],
                done = saved.micro?.[si + "-" + j]?.done;
              return (
                '<button class="talk-pick' +
                (done ? " done" : "") +
                '" data-ex="' +
                j +
                '"><span class="talk-bubble">' +
                // 카드의 말풍선은 들어갔을 때 나오는 첫 내담자 말과 같아야 한다.
                esc(
                  c
                    ? c.turns[0]
                    : saved.micro?.[si + "-" + j]?.turns?.[0] || scenes[si][j][0],
                ) +
                '</span><img class="talk-person" src="/person' +
                (c ? set.imgs[j] : (si + j) % 5) +
                '.png" alt=""><span class="talk-foot"><b>' +
                (c
                  ? esc(c.name) + "</b><small>" + esc(c.profile) + "</small>"
                  : "축어록 " + (j + 1) + "</b>") +
                (done ? "<em>✓ 완료</em>" : "<em>연습하기 →</em>") +
                "</span></button>"
              );
            })
            .join("");
      frame(
        s[0],
        "<h1>" +
          s[0] +
          " 연습</h1><p>" +
          (loading
            ? "새 내담자 세 명을 모시고 있어요…"
            : "이야기를 듣고 싶은 내담자를 골라 보세요.") +
          "</p>" +
          '<div class="talk-picks">' +
          cards +
          "</div>" +
          (connected.live && !loading
            ? '<div class="actions">' +
              btn("newClients", "새 내담자 만나기", true) +
              "</div>"
            : ""),
        "skills",
      );
      on("newClients", () => {
        if (
          busy &&
          !confirm("쓰고 있던 초안이 사라져요. 새 내담자를 만날까요?")
        )
          return;
        genFailed.delete(failId);
        saved.microSets ??= {};
        saved.microSets[si] = null;
        save();
        render();
      });
      if (loading)
        task(async (current) => {
          try {
            // 서로 다른 카테고리 3개에서 주제를 하나씩 무작위로 뽑아 매번 다른 인물이 나오게 한다.
            const shuffle = (a) => a.sort(() => Math.random() - 0.5);
            const picks = shuffle(Object.entries(topics))
              .slice(0, 3)
              .map(
                ([cat, list]) =>
                  cat + " · " + list[Math.floor(Math.random() * list.length)],
              );
            const data = await askMicro("clients", {
              skill: s[0],
              criteria: s[4],
              topics: picks,
              avoid: (set?.clients || []).map((c) => c.profile + " · " + c.topic),
            });
            if (!validClients(data)) throw Error("bad clients");
            if (!current()) return;
            // 픽셀 이미지 성별: person0·2·4 = 여성, person1·3 = 남성.
            // 성별에 맞는 이미지를 겹치지 않게 고르고, 모자라면 같은 성별 안에서 다시 쓴다.
            const pool = { 여: shuffle([...faces.여]), 남: shuffle([...faces.남]) };
            const imgs = data.clients.map((c, j) => {
              const g = genderOf(c.gender, j % 2 ? "남" : "여");
              if (!pool[g].length) pool[g] = shuffle([...faces[g]]);
              return pool[g].shift();
            });
            saved.microDone ??= {};
            saved.micro ??= {};
            [0, 1, 2].forEach((j) => {
              const id = si + "-" + j;
              if (saved.micro[id]?.done) saved.microDone[id] = true;
              const c = data.clients[j];
              saved.micro[id] = {
                draft: "",
                revision: "",
                checks: [],
                turns: c.turns,
                topic: { category: c.name + " · " + c.profile, topic: c.topic },
              };
            });
            saved.microSets ??= {};
            saved.microSets[si] = { clients: data.clients, imgs };
            save();
            render();
          } catch (e) {
            if (!current()) return;
            genFailed.add(failId);
            render();
            msg("새 내담자를 만들지 못해 기본 축어록을 보여드려요.");
          }
        });
      document.querySelectorAll("[data-ex]").forEach(
        (b) =>
          (b.onclick = () => {
            ex = +b.dataset.ex;
            let x = item();
            stage = x.done ? "feedback" : x.stage || "draft";
            render();

          }),
      );
      return;
    }
    let x = item(),
      v = s[5][ex],
      scene = scenes[si][ex],
      turns =
        x.turns ||
        (x.line
          ? [
              x.line,
              "그 이야기를 조금 더 들려주실래요?",
              "방금 말씀드린 일이 요즘 자꾸 마음에 남아요.",
            ]
          : [scene[0], scene[1], v[0]]);
    const genId = si + "-" + ex,
      // OpenAI 내담자 세트를 쓰는 환경에서는 여기서 따로 축어록을 만들지 않는다
      // (세트 생성이 실패했을 때 카드와 다른 대화가 새로 생기는 것을 막는다).
      generating =
        stage === "draft" &&
        connected.gemini &&
        !connected.live &&
        !x.turns &&
        !x.draft &&
        !genFailed.has(genId);
    const step = { draft: 1, check: 2, revision: 3, feedback: 4 }[stage];
    let body =
      '<span class="smalltag">축어록 ' +
      (ex + 1) +
      " · " +
      step +
      " / 4</span>" +
      (x.turns && x.topic
        ? ' <span class="smalltag">' +
          esc(x.topic.category + " · " + x.topic.topic) +
          "</span>"
        : "") +
      "<h1>" +
      s[0] +
      ' 연습</h1><div class="exchange">' +
      (generating
        ? '<p class="muted">새 축어록을 만들고 있어요…</p>'
        : turns
        .map(
          (t, i) =>
            '<div class="turn ' +
            (i === 1 ? "counselor" : "") +
            '"><strong>' +
            (i === 1 ? "상담자" : "내담자") +
            "</strong><p>" +
            esc(t) +
            "</p></div>",
        )
        .join("")) +
      "</div>";
    if (stage === "draft" && !generating)
      body +=
        "<h3>" +
        s[0] +
        " 기법으로 다음 한마디를 써 보세요.</h3>" +
        field("draft", x.draft, "내담자에게 건넬 말을 적어보세요.") +
        btn("next", "체크리스트 확인");
    if (stage === "check")
      body +=
        "<h3>나의 초안</h3><p>" +
        esc(x.draft) +
        "</p><h3>체크리스트</h3>" +
        s[4]
          .map(
            (t, i) =>
              '<label class="check"><input type="checkbox" data-check="' +
              i +
              '" ' +
              (x.checks.includes(i) ? "checked" : "") +
              "> " +
              esc(t) +
              "</label>",
          )
          .join("") +
        '<div class="actions">' +
        btn("next", "수정안 작성") +
        btn("direct", "제출하기", true) +
        "</div>";
    if (stage === "revision")
      body +=
        "<h3>나의 초안</h3><p>" +
        esc(x.draft) +
        "</p><h3>수정안</h3>" +
        field("revision", x.revision, "점검한 내용을 반영해 다시 써보세요.") +
        '<div class="actions">' +
        btn("prev", "체크리스트로", true) +
        btn(
          "next",
          connected.live || connected.gemini
            ? "AI 피드백 받기"
            : "수정안 피드백 보기",
        ) +
        "</div>";
    if (stage === "feedback")
      body +=
        feedbackView(
          validReview(x.review) ? x.review : localReview(x, s, v, scene),
          x,
        ) +
        (x.ai && !x.review
          ? "<details><summary>이전 AI 피드백 보기</summary><p>" +
            esc(x.result) +
            "</p></details>"
          : "") +
        '<div class="actions">' +
        btn("again", "다시 수정하기", true) +
        btn("choose", "다른 축어록 연습") +
        "</div>";
    frame(s[0], body, "skills");
    watch("draft", x, "draft");
    watch("revision", x, "revision");
    document.querySelectorAll("[data-check]").forEach(
      (b) =>
        (b.onchange = () => {
          let n = +b.dataset.check;
          x.checks = b.checked
            ? [...x.checks, n]
            : x.checks.filter((i) => i !== n);
          save();
        }),
    );
    function set(k) {
      stage = x.stage = k;
      save();
      render();
    }
    if (generating)
      task(async (current) => {
        try {
          const pick = pickTopic(si);
          const data = jsonReply(
            await ask("transcript", {
              skill: s[0],
              category: pick?.category || "",
              topic: pick?.topic || "",
              seed: [scene[0], scene[1], v[0]],
              // 카드에 보였던 첫 내담자 말로 대화를 시작한다.
              first: scene[0],
            }),
          );
          if (Array.isArray(data.turns)) data.turns[0] = scene[0];
          if (
            !Array.isArray(data.turns) ||
            data.turns.length !== 3 ||
            data.turns.some((t) => typeof t !== "string" || !t.trim())
          )
            throw Error("bad turns");
          if (!current()) return;
          x.turns = data.turns;
          x.topic = pick;
          save();
          render();
        } catch (e) {
          if (!current()) return;
          genFailed.add(genId);
          render();
          msg("축어록 생성에 실패해 기본 축어록을 보여드려요.");
        }
      });
    on("prev", () => set(stage === "check" ? "draft" : "check"));
    on("again", () => set("revision"));
    on("choose", () => {
      stage = "pick";
      render();
    });
    on("next", () => {
      if (stage === "draft") {
        if (!x.draft.trim())
          return msg("먼저 상담자로서의 첫 반응을 적어주세요.");
        set("check");
      } else if (stage === "check") {
        if (!x.revision) x.revision = x.draft;
        set("revision");
      } else if (stage === "revision") submit(false);
    });
    on("direct", () => submit(true));
    function submit(direct) {
      const answer = direct ? x.draft : x.revision;
      if (!answer.trim()) return msg("제출할 답변을 입력해 주세요.");
      task(async (current) => {
        const buttons = document.querySelectorAll("#next,#direct,#prev");
        buttons.forEach((b) => (b.disabled = true));
        try {
          const review = connected.live
            ? await askMicro("feedback", {
                skill: s[0],
                client: saved.microSets?.[si]?.clients[ex] || null,
                turns,
                draft: x.draft,
                answer,
                submittedDraftDirectly: direct,
                criteria: s[4],
                checked: x.checks.map((i) => s[4][i]),
              })
            : connected.gemini
            ? jsonReply(
                await ask("feedback", {
                  skill: s[0],
                  turns,
                  draft: x.draft,
                  revision: answer,
                  criteria: s[4],
                }),
              )
            : localReview({ ...x, revision: answer }, s, v, scene);
          if (!current()) return;
          if (!validReview(review))
            throw Error("피드백 항목을 확인할 수 없어요. 다시 시도해 주세요.");
          x.revision = answer;
          x.direct = direct;
          x.ai = connected.live || connected.gemini;
          x.review = review;
          x.done = true;
          saved.recent = s[0] + " · 축어록 " + (ex + 1);
          archive({
            type: "micro",
            skill: si,
            ex,
            client: saved.microSets?.[si]?.clients[ex]?.name || "",
            topic: x.topic || null,
            turns,
            draft: x.draft,
            revision: answer,
            direct,
            checks: [...x.checks],
            ai: x.ai,
            review,
          });
          set("feedback");
        } finally {
          buttons.forEach((b) => (b.disabled = false));
        }
      });
    }
  }
  // 라이브(음성) 대화는 한 회기에 20분까지. 연결을 끊었다 다시 들어와도 남은 시간이 이어진다.
  const LIVE_LIMIT = 20 * 60 * 1000;
  let voiceCase = null,
    voiceStart = 0;
  const liveLeft = (c) =>
    Math.max(
      0,
      LIVE_LIMIT -
        (c?.liveUsed || 0) -
        (voiceCase === c && voiceStart ? Date.now() - voiceStart : 0),
    );
  const clock = (ms) => {
    const s = Math.ceil(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };
  const liveTimer = (c) => {
    const left = liveLeft(c);
    return (
      '<span class="live-timer' +
      (left <= 2 * 60 * 1000 ? " warn" : "") +
      '" id="live-timer" role="timer">⏱ 남은 시간 ' +
      clock(left) +
      " / 20:00</span>"
    );
  };
  setInterval(() => {
    if (!voice || !voiceCase || !voiceStart) return;
    const left = liveLeft(voiceCase);
    const t = el("live-timer");
    if (t) {
      t.textContent = "⏱ 남은 시간 " + clock(left) + " / 20:00";
      t.classList.toggle("warn", left <= 2 * 60 * 1000);
    }
    if (left <= 0) {
      endVoice();
      render();
      msg("20분이 지나 라이브 대화를 마쳤어요. 다음 단계로 넘어가 주세요.");
    }
  }, 1000);
  function endVoice() {
    if (voiceCase && voiceStart) {
      voiceCase.liveUsed = Math.min(
        LIVE_LIMIT,
        (voiceCase.liveUsed || 0) + (Date.now() - voiceStart),
      );
      save();
    }
    voiceCase = null;
    voiceStart = 0;
    channel?.close();
    voice?.close();
    mic?.getTracks().forEach((t) => t.stop());
    if (audio) audio.srcObject = null;
    voice = mic = channel = audio = null;
  }
  async function startVoice(c, p) {
    if (voice) {
      endVoice();
      render();
      return;
    }
    if (liveLeft(c) <= 0) {
      msg("이번 회기의 라이브 대화 시간(20분)을 모두 사용했어요.");
      return;
    }
    const stamp = requestId;
    try {
      mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (stamp !== requestId) {
        endVoice();
        return;
      }
      const pc = (voice = new RTCPeerConnection());
      mic.getTracks().forEach((t) => pc.addTrack(t, mic));
      audio = new Audio();
      audio.autoplay = true;
      pc.ontrack = (e) => {
        if (audio) audio.srcObject = e.streams[0];
      };
      pc.onconnectionstatechange = () => {
        if (pc !== voice) return;
        if (
          pc.connectionState === "failed" ||
          pc.connectionState === "disconnected"
        ) {
          endVoice();
          render();
          msg("음성 연결이 끊겼어요. 다시 입장해 주세요.");
        } else render();
      };
      const dc = (channel = pc.createDataChannel("events"));
      dc.onmessage = (e) => {
        if (pc !== voice) return;
        let a = JSON.parse(e.data);
        if (a.type === "error") {
          msg(
            "음성 세션 오류가 발생했어요. 연결을 종료한 후 다시 시도해 주세요.",
          );
          return;
        }
        if (
          [
            "response.output_audio_transcript.done",
            "conversation.item.input_audio_transcription.completed",
          ].includes(a.type) &&
          a.transcript
        ) {
          c.chat.push({
            who: a.type.startsWith("response") ? "client" : "me",
            text: a.transcript,
            live: true,
          });
          save();
          render();
        }
      };
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      const r = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sdp: offer.sdp,
          client: ci,
          // 수련생의 가설·개념화는 상담자 메모라 내담자에게 보내지 않는다.
          context: {
            profile: p,
            gender: c.generated?.gender || intakeNotes[ci][0],
            intake: intakeRows(p, ci),
            session: c.finished + 1,
            history: c.history.map((h) => ({
              session: h.session,
              chat: h.chat.slice(-60),
            })),
            chat: c.chat.slice(-20),
          },
        }),
      });
      if (!r.ok) throw Error();
      await pc.setRemoteDescription({ type: "answer", sdp: await r.text() });
      voiceCase = c;
      voiceStart = Date.now();
      render();
    } catch {
      endVoice();
      msg("음성 연결을 열지 못했어요. 마이크 권한과 API 설정을 확인해 주세요.");
    }
  }
  const intakeNotes = [
    [
      "여",
      "대학교 4학년 · 인문계열",
      "자발 내방",
      "지난달 채용 설명회 이후 공고를 매일 열어 보지만 지원서 첫 문장을 쓰다가 창을 닫는 날이 많다고 함. 친구들과 취업 이야기가 나오면 자리를 먼저 뜬 적이 두 차례 있음.",
      "마감 전날 잠드는 데 한 시간가량 걸림.",
      "학내 진로 상담 1회",
      "선배와 이야기할 때처럼 제 생각을 말로 꺼내 보고 싶어요.",
      "지원서를 언급하며 손가락으로 무릎을 두드림. 동아리 활동에 대해 물었을 때에는 표정이 밝아지고 답변이 길어짐.",
    ],
    [
      "남",
      "유통회사 · 운영팀 대리",
      "주변 권유",
      "두 달 전 팀 이동 후 동료의 부탁으로 본래 업무가 밀림. 지난주 세 차례 야근함. 거절할 문장을 미리 생각하지만 상대 앞에서는 “제가 할게요”라고 답한다고 함.",
      "야근한 날에도 다음 날 일정을 떠올리며 늦게 잠듦.",
      "없음",
      "제가 할 수 있는 만큼만 맡겠다는 말을 해 보고 싶어요.",
      "책상 끝에 가방을 올린 채 면담을 시작함. 부탁받던 장면은 구체적으로 설명했으나 본인의 감정을 묻자 잠시 침묵함.",
    ],
    [
      "여",
      "프리랜서 · 편집 디자이너",
      "자발 내방",
      "세 달 전 가까운 친구가 이사한 뒤 연락 간격이 길어짐. 약속을 제안할 때마다 자신이 매달리는 듯해 최근에는 작성한 메시지를 지운다고 함. 혼자 그림을 그리면 마음이 조금 가라앉음.",
      "작업 마감 주간을 제외하면 평소와 비슷함.",
      "대학 시절 개인상담 3회",
      "서운하다는 말을 꺼내도 관계가 괜찮을지 알고 싶어요.",
      "친구의 사정을 먼저 설명한 뒤 작은 목소리로 본인의 서운함을 표현함. 스케치북을 꺼내 최근 작업을 보여 줌.",
    ],
    [
      "남",
      "제조업체 · 사무직",
      "자발 내방",
      "가족의 통원 일정과 업무가 겹치면서 개인 약속을 한 달간 세 차례 취소함. 형제가 분담을 제안했으나 자신이 챙겨야 마음이 놓인다고 함.",
      "병원에 가는 날은 평소보다 일찍 깨고 다시 잠들기 어려움.",
      "없음",
      "가족에게 부탁하고도 마음 편히 쉬는 날이 있었으면 해요.",
      "면담 중 휴대전화를 뒤집어 놓음. 형제의 제안을 이야기하면서 길게 숨을 내쉬고 잠시 창밖을 바라봄.",
    ],
    [
      "여",
      "대학 졸업 · 취업 준비",
      "주변 권유",
      "최근 두 번의 면접 이후 친구들의 합격 소식을 반복해서 확인함. 모의 면접에서는 잘하던 답도 실제 면접에서는 떠오르지 않았다고 함. 스터디 동료가 상담을 권유함.",
      "면접 전날 자주 깨며 그 외에는 대체로 잘 잠.",
      "취업센터 모의 면접 참여, 개인상담 경험 없음",
      "남들과 비교하는 대신 제가 준비한 얘기를 해 보고 싶어요.",
      "스터디 상황을 설명할 때에는 목소리가 또렷함. 실제 면접 이야기를 하며 말이 빨라지고 두 손을 맞잡음.",
    ],
  ];
  // 이론 설명 요점 (theories.json의 sections)을 목록으로 그린다.
  function theoryPoints(t) {
    return t.sections
      .map(
        (sec) =>
          (sec.title ? "<h4>" + esc(sec.title) + "</h4>" : "") +
          "<ul>" +
          sec.points
            .map(
              ([label, text]) =>
                "<li>" + (label ? "<b>" + esc(label) + "</b> " : "") + esc(text) + "</li>",
            )
            .join("") +
          "</ul>",
      )
      .join("");
  }
  // 2회기 이론 피드백(구조화된 JSON)인지 확인한다.
  function validTheoryReview(r) {
    const arr = Array.isArray;
    return (
      r &&
      r.case &&
      arr(r.case.strengths) &&
      arr(r.case.improve) &&
      r.roleplay &&
      arr(r.roleplay.good) &&
      arr(r.roleplay.alt) &&
      r.next &&
      arr(r.next.questions)
    );
  }
  // 세 영역 피드백을 글로 펼친 버전 (회기 기록 저장용).
  function theoryReviewText(r) {
    return [
      "[사례개념화] " + r.case.summary,
      ...r.case.improve.map((x) => "- " + x.point),
      "[롤플레잉] " + r.roleplay.summary,
      "[다음 차시] " + r.next.preview,
      ...r.next.questions.map((q) => "- " + q),
    ].join("\n");
  }
  // 2회기 피드백 화면: 사례개념화 / 롤플레잉 / 다음 차시 예고 세 영역.
  function theoryReviewView(r, lensName) {
    const s = (v) => esc(String(v || ""));
    const part = (id, num, title, sub, inner) =>
      '<section class="fb-part fb-' +
      id +
      '" id="fb-' +
      id +
      '"><header><span class="fb-num">' +
      num +
      "</span><div><h3>" +
      title +
      "</h3><small>" +
      sub +
      "</small></div></header>" +
      inner +
      "</section>";
    // 카테고리마다 따로 박스를 두고, 소제목은 굵게 보여 준다.
    const cat = (cls, title, inner) =>
      '<div class="fb-cat ' + cls + '"><h4 class="fb-label ' + cls + '">' + title + "</h4>" + inner + "</div>";
    const summary = (v) => cat("sum", "한눈에 보기", '<p class="fb-summary">' + s(v) + "</p>");
    const items = (list, cls, fn) =>
      '<ul class="fb-list">' + list.map((x) => '<li class="' + cls + '">' + fn(x) + "</li>").join("") + "</ul>";
    const caseInner =
      summary(r.case.summary) +
      (r.case.strengths.length
        ? cat("ok", "잘 짚은 점", items(r.case.strengths, "ok", (x) =>
            "<b>" + s(x.point) + "</b>" +
            (x.evidence ? '<span class="fb-evidence">' + s(x.evidence) + "</span>" : "")))
        : "") +
      (r.case.improve.length
        ? cat("grow", "더 살펴볼 점", items(r.case.improve, "grow", (x) =>
            "<b>" + s(x.point) + "</b>" +
            (x.evidence ? '<span class="fb-evidence">' + s(x.evidence) + "</span>" : "") +
            (x.suggestion ? '<div class="fb-try"><small>스스로 점검해 볼 질문</small>' + s(x.suggestion) + "</div>" : "")))
        : "") +
      (r.case.example
        ? cat("ex", "다른 사례의 모범 개념화",
            '<details class="fb-example"><summary>' + s(lensName) + " 관점으로 다른 내담자를 개념화한 예 보기</summary><p>" + s(r.case.example) + "</p></details>")
        : "");
    const roleInner =
      summary(r.roleplay.summary) +
      (r.roleplay.good.length
        ? cat("ok", "잘 맞는 반응", r.roleplay.good.map((x) =>
            '<div class="fb-quote ok"><span class="fb-said">' + s(x.quote) + "</span><p>" + s(x.why) + "</p></div>").join(""))
        : "") +
      (r.roleplay.alt.length
        ? cat("grow", "다르게 해 볼 수 있는 반응", r.roleplay.alt.map((x) =>
            '<div class="fb-quote grow">' +
            (x.quote ? '<span class="fb-said before">' + s(x.quote) + "</span>" : "") +
            "<p>" + s(x.why) + "</p>" +
            (x.try ? '<span class="fb-said after"><small>다른 장면의 모범 반응</small>' + s(x.try) + "</span>" : "") +
            "</div>").join(""))
        : "");
    const nextInner =
      cat("sum", "3회기 방향", '<p class="fb-summary">' + s(r.next.preview) + "</p>") +
      (r.next.questions.length
        ? cat("next", "3회기에 살펴볼 것",
            '<ol class="fb-qs">' + r.next.questions.map((q) => "<li>" + s(q) + "</li>").join("") + "</ol>")
        : "");
    return (
      '<nav class="fb-nav" aria-label="피드백 영역"><a href="#fb-case">① 사례개념화</a><a href="#fb-role">② 롤플레잉</a><a href="#fb-next">③ 다음 차시</a></nav>' +
      part("case", "1", "사례개념화 피드백", "작성한 개념화를 " + s(lensName) + " 관점에서 돌아봐요", caseInner) +
      part("role", "2", "롤플레잉 피드백", "2회기 상담자 발화를 돌아봐요", roleInner) +
      part("next", "3", "다음 차시 예고", "3회기에서 이어 갈 것", nextInner)
    );
  }
  // 1회기 가설 피드백(2회기 시작 전)인지 확인한다.
  function validHypReview(r) {
    const str = (v) => typeof v === "string" && v.trim();
    return (
      r &&
      str(r.summary) &&
      r.intake &&
      str(r.intake.good) &&
      Array.isArray(r.fiveP) &&
      r.hypothesis &&
      str(r.hypothesis.strength) &&
      Array.isArray(r.next)
    );
  }
  function hypReviewText(r) {
    return [
      "[총평] " + r.summary,
      "[접수 기록] " + r.intake.good + (r.intake.missed ? " / " + r.intake.missed : ""),
      ...r.fiveP.map((f) => "- " + f.item + " (" + (f.level || "") + "): " + f.comment),
      "[가설] " + r.hypothesis.strength + " / " + r.hypothesis.improve,
      "[2회기에서 살펴볼 것]",
      ...r.next.map((q) => "- " + q),
    ].join("\n");
  }
  // 1회기 가설 피드백 화면: 접수 기록 활용 / 5P 점검 / 가설 / 2회기 탐색 방향.
  function hypReviewView(r) {
    const s = (v) => esc(String(v || ""));
    const part = (id, num, title, sub, inner) =>
      '<section class="fb-part fb-' + id + '"><header><span class="fb-num">' + num +
      "</span><div><h3>" + title + "</h3><small>" + sub + "</small></div></header>" + inner + "</section>";
    const cat = (cls, title, inner) =>
      '<div class="fb-cat ' + cls + '"><h4 class="fb-label ' + cls + '">' + title + "</h4>" + inner + "</div>";
    return (
      cat("sum", "한눈에 보기", '<p class="fb-summary">' + s(r.summary) + "</p>") +
      part(
        "case", "1", "접수 기록 활용", "기록지의 단서를 얼마나 끌어왔는지 돌아봐요",
        cat("ok", "잘 활용한 단서", "<p>" + s(r.intake.good) + "</p>") +
          (r.intake.missed
            ? cat("grow", "더 살펴볼 단서", '<div class="fb-try"><small>스스로 점검해 볼 질문</small>' + s(r.intake.missed) + "</div>")
            : ""),
      ) +
      part(
        "role", "2", "5P 항목별 점검", "칸에 맞는 내용인지, 근거가 있는지 살펴봐요",
        '<ul class="fb-list">' +
          r.fiveP
            .map((f) => {
              const ok = !String(f.level || "").includes("보완");
              return (
                '<li class="' + (ok ? "ok" : "grow") + '"><b>' + s(f.item) +
                ' <span class="verdict">' + s(f.level || "") + "</span></b>" +
                '<span class="fb-evidence">' + s(f.comment) + "</span></li>"
              );
            })
            .join("") +
          "</ul>",
      ) +
      part(
        "next", "3", "나의 가설", "다섯 요인이 하나의 흐름으로 이어지는지 봐요",
        cat("ok", "잘한 점", "<p>" + s(r.hypothesis.strength) + "</p>") +
          (r.hypothesis.improve ? cat("grow", "보완할 점", "<p>" + s(r.hypothesis.improve) + "</p>") : "") +
          (r.hypothesis.question
            ? '<div class="fb-try"><small>스스로 점검해 볼 질문</small>' + s(r.hypothesis.question) + "</div>"
            : "") +
          (r.next.length
            ? cat("next", "2회기에서 탐색해 볼 것", '<ol class="fb-qs">' + r.next.map((q) => "<li>" + s(q) + "</li>").join("") + "</ol>")
            : ""),
      )
    );
  }
  // "사례에 적용할 때 살펴볼 것" 목록.
  const theoryApply = (t) =>
    "<ul>" + t.apply.map((a) => "<li>" + esc(a) + "</li>").join("") + "</ul>";
  function intakeSheet(p, i) {
    const dates = ["11. 16.", "11. 18.", "11. 19.", "11. 23.", "11. 25."];
    const rows = intakeRows(p, i);
    return (
      '<article class="intake-sheet"><div class="intake-head"><div><small>상담공방 · 가상 상담센터</small><h2>접수면접 기록지</h2></div><small>기록번호　26-' +
      (1141 + i) +
      "<br>접수일　2026. " +
      dates[i] +
      "</small></div><table><tbody>" +
      rows
        .map(
          ([label, value]) =>
            '<tr><th scope="row">' +
            esc(label) +
            "</th><td>" +
            esc(value) +
            "</td></tr>",
        )
        .join("") +
      '</tbody></table><div class="signed"><small>수련용 가상 사례</small><span>접수자　이 ○ ○　(서명)</span></div></article>'
    );
  }
  // 접수면접 기록지의 [항목, 내용] 목록. 화면과 음성 내담자가 같은 기록을 쓴다.
  function intakeRows(p, i) {
    const a = intakeNotes[i];
    return client().generated?.rows || [
      ["성명", p[0] + " (가명)　 ·　" + a[0] + "　 ·　" + p[1].split(" · ")[0]],
      ["직업·소속", a[1]],
      ["내방 경위", a[2]],
      ["주호소 (내담자 표현)", "“" + p[3] + "”"],
      ["증상 및 경과", a[3]],
      [
        "위험성 선별",
        "자살 사고·자해 행동　면담 시 부인\n음주　" +
          [
            "월 1회 모임에서 한두 잔",
            "주 1회 맥주 한 캔",
            "최근 한 달 음주 없음",
            "가족 모임에서 가끔 한 잔",
            "평소 음주하지 않음",
          ][i] +
          "\n수면　" +
          a[4],
      ],
      ["이전 상담", a[5]],
      ["복용 약물", "현재 복용 중인 약물은 없다고 보고함."],
      ["상담 기대", "“" + a[6] + "”"],
      ["접수자 소견", a[7]],
    ];
  }
  function voiceRoom(c, p) {
    const label = voice
      ? voice.connectionState === "connected"
        ? "음성 연결됨"
        : "연결 중"
      : "음성 대기";
    return (
      '<div class="live-room"><div class="room-state" role="status">' +
      label +
      '</div><img class="room-guest" src="/person' +
      caseImg(ci) +
      '.png" alt="' +
      esc(p[0]) +
      '"><div class="guest-name">' +
      esc(p[0]) +
      ' · 내담자</div></div><h3>2회기 · 음성 롤플레잉</h3><p class="muted">' +
      (connected.live
        ? "마이크를 켜고 상담자로서 먼저 인사를 건네세요. 라이브 대화는 20분 동안 진행돼요."
        : "OpenAI API 키가 연결되면 이 상담실에서 실시간 음성 대화를 시작할 수 있어요.") +
      "</p>" +
      (connected.live ? liveTimer(c) : "") +
      '<div class="actions">' +
      (connected.live && (voice || liveLeft(c) > 0)
        ? btn("voice", voice ? "음성 연결 종료" : "마이크 켜고 입장")
        : "") +
      btn(
        "lens-next",
        connected.live ? "상담 마치고 이론 선택" : "이론 선택 연습하기",
        !connected.live,
      ) +
      "</div>"
    );
  }
  function theoryOptions(c) {
    return (
      '<h3>어떤 이론으로 이해해 볼까요?</h3><p class="muted">네 이론을 비교한 뒤, 이 사례를 설명할 이론 한 가지를 선택하세요.</p><fieldset class="lens-list"><legend>이론 렌즈 선택</legend>' +
      theories
        .map((t, i) => {
          return (
            '<div class="lens-card" style="--lens-color:' +
            esc(t.color || "#eee") +
            '"><label class="lens-title"><input type="radio" name="lens-choice" value="' +
            i +
            '" ' +
            (i === c.lens ? "checked" : "") +
            "> " +
            esc(t.name) +
            '</label><div class="lens-body"><details><summary>이론 자세히 보기</summary>' +
            theoryPoints(t) +
            "</details><details><summary>사례에 적용할 때 살펴볼 것</summary>" +
            theoryApply(t) +
            "</details></div></div>"
          );
        })
        .join("") +
      '</fieldset><div class="actions">' +
      btn("write-case", "선택한 이론으로 작성하기") +
      "</div>"
    );
  }

  const ps = [
    "현재 호소 문제",
    "취약 요인",
    "촉발 요인",
    "유지 요인",
    "보호 요인",
  ];
  function caseView() {
    let c = client(),
      p = c.generated?.profile || people[ci],
      n = c.finished + 1,
      k = c.step || "intake",
      intakePending =
        k === "intake" &&
        (connected.live || connected.gemini) &&
        !c.generated &&
        !genFailed.has("intake-" + ci),
      hypPending =
        k === "hypfb" &&
        connected.live &&
        !validHypReview(c.hypReview) &&
        !genFailed.has("hyp-" + ci),
      b = intakePending
        ? '<div class="lead" style="--pastel:' +
          skills[ci][2] +
          '"><span class="avatar avatar-new">?</span><div><span class="eyebrow">1회기 · 가상 내담자</span><h1>새 내담자</h1></div></div>'
        : '<div class="lead" style="--pastel:' +
          skills[ci][2] +
          '"><img class="avatar" src="/person' +
          caseImg(ci) +
          '.png" alt=""><div><span class="eyebrow">' +
          (c.finished === 3
            ? "상담 완료"
            : k === "hypfb"
              ? "1회기 피드백"
              : n + "회기") +
          " · 가상 내담자</span><h1>" +
          esc(p[0]) +
          ' <small class="muted">' +
          esc(p[1]) +
          "</small></h1></div></div>";
    if (k === "pause" || k === "done") {
      const last = c.history.at(-1);
      b +=
        "<h3>" +
        (k === "done" ? "세 회기를 마쳤어요." : "다음 시간에 만나요.") +
        "</h3><p>" +
        c.finished +
        "회기 기록이 저장되었어요.</p>" +
        (validTheoryReview(last?.review)
          ? '<section class="fb-part fb-next"><header><span class="fb-num">3</span><div><h3>다음 차시 예고</h3><small>3회기에서 이어 갈 것</small></div></header><p class="fb-summary">' +
            esc(last.review.next.preview) +
            '</p><ol class="fb-qs">' +
            last.review.next.questions.map((q) => "<li>" + esc(q) + "</li>").join("") +
            "</ol></section>"
          : last?.note
            ? '<div class="soft">' + esc(last.note) + "</div>"
            : "") +
        '<div class="actions">' +
        btn("home", "상담실로 돌아가기", true) +
        (k === "pause" && !justFinished
          ? btn(
              "resume",
              n + "회기 시작하기",
            )
          : "") +
        "</div>";
    } else if (k === "hypfb") {
      // 2회기 시작 전: 접수 기록 활용과 1회기 5P·가설에 대한 피드백.
      const mine =
        '<details class="fb-recall"><summary>접수 기록과 내가 쓴 5P·가설 다시 보기</summary>' +
        intakeSheet(p, ci) +
        ps
          .map((q, i) => "<h4>" + q + '</h4><p class="soft">' + esc(c.p[i] || "") + "</p>")
          .join("") +
        '<h4>나의 가설</h4><p class="soft">' +
        esc(c.hypothesis || "") +
        "</p></details>";
      b +=
        '<div class="fb-head"><span class="smalltag">1회기 마무리</span><h2>1회기 접수 기록 · 가설 피드백</h2></div>' +
        mine;
      if (validHypReview(c.hypReview))
        b +=
          hypReviewView(c.hypReview) +
          '<div class="actions">' +
          btn("start2", "피드백 확인 완료") +
          "</div>";
      else if (hypPending)
        b += '<p class="muted">접수 기록과 1회기 가설을 살펴보고 있어요…</p>';
      else
        b +=
          '<div class="soft"><b>스스로 점검해 보세요</b><ul>' +
          [
            "접수 기록의 내방 경위·증상·접수자 관찰 중 5P에 끌어온 단서는 무엇인가요?",
            "촉발 요인과 유지 요인이 서로 다른 내용(최근 사건 / 지금 문제를 계속되게 하는 패턴)으로 적혔나요?",
            "가설이 다섯 요인을 하나의 흐름으로 잇고, ‘~일 수 있다’처럼 잠정적으로 쓰였나요?",
            "2회기에서 내담자에게 직접 확인해 보고 싶은 것은 무엇인가요?",
          ]
            .map((q) => "<li>" + q + "</li>")
            .join("") +
          "</ul></div>" +
          '<div class="actions">' +
          (connected.live ? btn("retry-hyp", "AI 피드백 다시 받기", true) : "") +
          btn("start2", "점검 완료") +
          "</div>";
    } else if (k === "intake" && intakePending) {
      b += '<p class="muted">접수면접 기록지를 만들고 있어요…</p>';
    } else if (k === "intake") {
      b +=
        intakeSheet(p, ci) +
        '<div class="actions">' +
        (connected.live && c.finished === 0
          ? btn("newCase", "새 내담자로 바꾸기", true)
          : "") +
        btn("begin", "1회기 탐색 시작") +
        "</div>";
    } else if (k === "chat" && n === 2) {
      b += voiceRoom(c, p);
    } else if (k === "lenses") {
      b += theoryOptions(c);
    } else if (k === "chat") {
      b +=
        '<div class="scene"><img class="scene-room" src="/room.png" alt="상담실"><img class="scene-person" src="/person' +
        caseImg(ci) +
        '.png" alt="' +
        esc(p[0]) +
        '"></div>' +
        c.chat
          .map(
            (v) =>
              '<div class="bubble ' +
              (v.who === "me" ? "me" : "") +
              '"><b>' +
              (v.who === "me" ? "나" : esc(p[0])) +
              "</b>　" +
              esc(v.text) +
              "</div>",
          )
          .join("") +
        (working && c.typing
          ? '<div class="bubble typing"><b>' + esc(p[0]) + "</b>　…</div>"
          : "") +
        field("reply", c.reply || "", "상담자의 반응을 입력하세요. (Enter 전송 · Shift+Enter 줄바꿈)") +
        (connected.live && (voice || c.liveUsed) ? liveTimer(c) : "") +
        '<div class="actions">' +
        btn("say", "말 건네기") +
        (connected.live && (voice || liveLeft(c) > 0)
          ? btn("voice", voice ? "음성 종료" : "LIVE 음성 대화 (20분)", true)
          : "") +
        btn(
          "form",
          n === 1
            ? "탐색 종료"
            : n === 2
              ? "이론렌즈 선택"
              : "개념화 발전시키기",
          true,
        ) +
        "</div>";
    } else if (k === "form") {
      if (n === 1) {
        b +=
          '<h3>5P 공식</h3><p class="muted">축어록에서 확인한 단서를 적으세요. 더 알아볼 내용은 “추가 탐색”으로 표시할 수 있어요.</p>' +
          ps
            .map(
              (q, i) =>
                "<label>" + q + field("p" + i, c.p[i] || "", q) + "</label>",
            )
            .join("") +
          "<h3>나의 가설</h3>" +
          field(
            "hyp",
            c.hypothesis,
            "다섯 요인을 연결해 잠정적인 가설 하나를 작성하세요.",
          );
      } else if (n === 2) {
        const i = c.lens ?? 0;
        b +=
          '<span class="smalltag">' +
          esc(lenses[i]) +
          '</span><h3>나의 사례개념화</h3><div class="lens-guide"><b>사례에 적용할 때 살펴볼 것</b>' +
          theoryApply(theories[i]) +
          "</div><details><summary>" +
          esc(lenses[i]) +
          " 이론 다시 보기</summary>" +
          '<div class="lens-body">' +
          theoryPoints(theories[i]) +
          "</div></details><details><summary>접수 기록과 1회기 가설 보기</summary>" +
          intakeSheet(p, ci) +
          "<p>" +
          esc(c.hypothesis) +
          "</p></details>" +
          (validHypReview(c.hypReview)
            ? '<details class="fb-recall"><summary>1회기 가설 피드백 다시 보기</summary>' +
              hypReviewView(c.hypReview) +
              "</details>"
            : "") +
          "<label>사례개념화 작성" +
          field(
            "theory",
            c.theory,
            "내담자의 발화나 행동을 근거로 어려움을 설명하고, 이 이론에 따른 상담 목표와 개입을 적어보세요.",
          ) +
          "</label>";
      } else {
        b +=
          "<h3>나의 개념화 발전시키기</h3>" +
          (validTheoryReview(c.history[1]?.review)
            ? '<details class="fb-recall"><summary>2회기 피드백 다시 보기</summary>' +
              theoryReviewView(c.history[1].review, lenses[c.lens || 0]) +
              "</details>"
            : '<div class="soft">' + esc(c.history[1]?.note) + "</div>") +
          "<h3>3회기에서 달라진 이해</h3>" +
          field(
            "develop",
            c.develop,
            "이전 가설에서 수정할 점과 다음에 확인하고 싶은 단서를 적어주세요.",
          );
      }
      b +=
        '<div class="actions">' +
        btn("talk", n === 2 ? "이론 다시 선택" : "대화로 돌아가기", true) +
        btn(
          "finish",
          n === 2
            ? connected.live || connected.gemini
              ? "AI 피드백 받기"
              : "연습 예시 확인"
            : n + "회기 마치기",
        ) +
        "</div>";
    } else if (k === "review") {
      b +=
        '<div class="fb-head"><span class="smalltag">' +
        esc(lenses[c.lens || 0]) +
        " · " +
        (c.ai ? "AI 피드백" : "연습 예시") +
        "</span><h2>2회기 피드백</h2></div>" +
        (validTheoryReview(c.review)
          ? theoryReviewView(c.review, lenses[c.lens || 0])
          : '<div class="soft">' + esc(c.note) + "</div>") +
        '<div class="actions">' +
        btn("close", "2회기 마치기") +
        "</div>";
    }
    // 내담자가 매칭되기 전(기록지 생성 중)에는 창 제목을 비워 둔다.
    frame(intakePending ? "" : esc(p[0]) + "의 상담실", b, "cases");
    const move = (s) => {
      c.step = s;
      save();
      render();
    };
    const first = () => {
      c.liveUsed = 0;
      c.chat = [
        {
          who: "client",
          text:
            n === 1
              ? p[3]
              : n === 2
                ? p[5]
                : "저번에 나눴던 이야기를 오늘 조금 더 해 보고 싶어요.",
        },
      ];
      c.cue = "잠시 말을 고르는 중";
      move("chat");
    };
    if (intakePending)
      task(async (current) => {
        try {
          let record, topicKey;
          if (connected.live) {
            // 25개 사례 주제 중 다른 자리에서 쓰지 않은 것을 무작위로 고른다.
            const others = Object.entries(saved.cases || {}).filter(
              ([key, o]) => +key !== ci && o.generated,
            );
            const usedTopics = others.map(([, o]) => o.topicKey);
            const all = Object.entries(topics).flatMap(([cat, list]) =>
              list.map((t) => cat + " · " + t),
            );
            const fresh = all.filter((t) => !usedTopics.includes(t));
            const pool = fresh.length ? fresh : all;
            topicKey = pool[Math.floor(Math.random() * pool.length)] || "";
            record = await askMicro("case", {
              topic: topicKey,
              avoid: others.map(
                ([, o]) =>
                  o.generated.profile[1] + " · " + o.generated.profile[2],
              ),
            });
          } else
            record = jsonReply(
              await ask("intake", { client: ci + 1, seed: people[ci] }),
            );
          if (!current() || (c.step || "intake") !== "intake") return;
          if (
          !Array.isArray(record.profile) ||
          record.profile.length !== 6 ||
          !record.profile.every((t) => typeof t === "string" && t.trim()) ||
          !Array.isArray(record.rows) ||
          record.rows.length < 5 ||
          !record.rows.every(
            (row) =>
              Array.isArray(row) &&
              row.length === 2 &&
              row.every((t) => typeof t === "string" && t.trim()),
          )
        )
            throw Error("bad intake");
          c.generated = record;
          c.topicKey = topicKey;
          c.img = record.gender ? pickCaseImg(record.gender, ci) : ci;
          save();
          render();
        } catch (e) {
          if (!current()) return;
          genFailed.add("intake-" + ci);
          render();
          msg("기록지 생성에 실패해 기본 기록지를 보여드려요.");
        }
      });
    on("begin", first);
    on("newCase", () => {
      // 1회기 시작 전에만 보이는 버튼. 이 자리의 기록을 비우면 다시 생성된다.
      genFailed.delete("intake-" + ci);
      delete saved.cases[ci];
      save();
      render();
    });
    // 1회기를 마치면 피드백 → "다음 시간에 만나요" → 2회기 시작 순서로 진행한다.
    // (이전 방식으로 피드백 없이 쉬는 중이던 사례는 2회기 시작 전에 피드백을 먼저 본다.)
    on("resume", () =>
      n === 2 && !validHypReview(c.hypReview) && !genFailed.has("hyp-" + ci)
        ? move("hypfb")
        : first(),
    );
    on("start2", () => {
      justFinished = false;
      move("pause");
    });
    on("retry-hyp", () => {
      genFailed.delete("hyp-" + ci);
      render();
    });
    if (hypPending)
      task(async (current) => {
        try {
          const h1 = c.history.find((h) => h.session === 1);
          const review = await askMicro("hypothesis", {
            profile: p,
            intake: intakeRows(p, ci),
            chat: (h1?.chat || []).slice(-60),
            fiveP: ps.map((q, i) => [q, c.p[i] || ""]),
            hypothesis: c.hypothesis || "",
          });
          if (!validHypReview(review)) throw Error("bad hypothesis review");
          c.hypReview = review;
          if (h1) h1.hypReview = review;
          archive({
            type: "case",
            hypfb: true,
            slot: ci,
            img: caseImg(ci),
            name: p[0],
            info: p[1],
            session: 1,
            lens: "",
            chat: [],
            work: [
              ...ps.map((q, i) => [q, c.p[i] || ""]),
              ["나의 가설", c.hypothesis || ""],
            ],
            note: hypReviewText(review),
            review: null,
            hypReview: review,
          });
          if (current()) render();
        } catch (e) {
          if (!current()) return;
          genFailed.add("hyp-" + ci);
          render();
          msg("가설 피드백을 받지 못했어요. 아래 질문으로 먼저 점검하거나 다시 시도해 주세요.");
        }
      });
    on("home", () => go("home"));
    on("voice", () => task(() => startVoice(c, p)));
    watch("reply", c, "reply");
    if (el("reply"))
      el("reply").onkeydown = (e) => {
        // 한글 입력 조합 중의 Enter는 무시한다.
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
          e.preventDefault();
          el("say")?.click();
        }
      };
    on("say", () => {
      const t = c.reply?.trim();
      if (!t) return msg("먼저 내담자에게 건넬 말을 입력해 주세요.");
      task(async (current) => {
        const turns = c.chat.filter((v) => v.who === "me").length;
        const lines = [
          [
            "공고를 보면 제가 잘할 수 있을지부터 걱정해요.",
            "부탁을 거절하면 다음부터 저를 빼고 일할 것 같아요.",
            "친구가 이사한 뒤에 같이 보내는 시간이 줄었어요.",
            "일정이 겹치는 날이면 제 일을 제일 먼저 미뤄요.",
            "면접을 보고 나면 친구들 소식을 더 자주 찾아봐요.",
          ][ci],
          p[5],
          "그때 무슨 생각이 들었는지 조금 더 이야기해 보고 싶어요.",
        ];
        // 상담자의 말을 먼저 화면에 올리고, 내담자가 답하는 동안 기다림 표시를 보여 준다.
        const before = c.chat.slice();
        c.chat.push({ who: "me", text: t });
        c.reply = "";
        c.typing = true;
        save();
        render();
        msg("내담자가 답을 고르고 있어요…");
        let answer;
        try {
          answer = connected.live
            ? await askDialogue({
                profile: p,
                gender: c.generated?.gender || intakeNotes[ci][0],
                intake: intakeRows(p, ci),
                session: n,
                history: c.history.map((h) => ({
                  session: h.session,
                  chat: h.chat.slice(-60),
                })),
                chat: before.slice(-30),
                reply: t,
              })
            : connected.gemini
              ? await ask("dialogue", {
                  profile: p,
                  intake: intakeRows(p, ci),
                  session: n,
                  chat: before.slice(-12),
                  reply: t,
                })
              : lines[Math.min(turns, 2)];
        } catch (e) {
          // 실패하면 보낸 말을 입력창으로 되돌린다.
          c.typing = false;
          if (current()) {
            c.chat = before;
            c.reply = t;
            save();
            render();
          }
          throw e;
        }
        c.typing = false;
        // 화면을 떠났어도 대화 기록에는 내담자의 답을 남긴다.
        c.chat.push({ who: "client", text: answer });
        c.cue = /불안|걱정|긴장|부담|무서|불편/.test(answer)
          ? "조심스럽게 시선을 내림"
          : /편해|안도|고마|다행/.test(answer)
            ? "얼굴에 옅은 미소가 번짐"
            : "천천히 고개를 끄덕임";
        save();
        if (!current()) return;
        render();
        msg("");
        el("reply")?.focus();
      });
    });
    on("form", () => {
      if (!c.chat.some((v) => v.who === "me"))
        return msg("내담자에게 한 번 이상 반응해 주세요.");
      endVoice();
      move("form");
    });
    on("talk", () => move(n === 2 ? "lenses" : "chat"));
    on("lens-next", () => {
      if (
        connected.live &&
        !(
          c.chat.some((v) => v.who === "me") &&
          c.chat.some((v) => v.who === "client" && v.live)
        )
      )
        return msg(
          "상담자와 내담자가 한 번씩 대화를 주고받으면 이론을 선택할 수 있어요.",
        );
      endVoice();
      move("lenses");
    });
    document.querySelectorAll('[name="lens-choice"]').forEach(
      (o) =>
        (o.onchange = () => {
          c.lens = Number(o.value);
          save();
        }),
    );
    on("write-case", () => {
      if (!Number.isInteger(c.lens))
        return msg("먼저 이론 한 가지를 선택해 주세요.");
      move("form");
    });
    ps.forEach((q, i) => {
      if (el("p" + i))
        el("p" + i).oninput = (e) => {
          c.p[i] = e.target.value;
          save();
        };
    });
    watch("hyp", c, "hypothesis");
    watch("theory", c, "theory");
    watch("develop", c, "develop");
    if (el("lens"))
      el("lens").onchange = (e) => {
        c.lens = +e.target.value;
        save();
        render();
      };
    function finish(note) {
      justFinished = true;
      c.finished = n;
      c.history.push({
        session: n,
        chat: [...c.chat],
        note,
        ...(n === 2 && c.review ? { review: c.review } : {}),
      });
      saved.recent = p[0] + " · " + n + "회기";
      archive(caseEntry(c, p, ci, c.history.at(-1)));
      // 1회기는 접수 기록·가설 피드백부터 보여 준다.
      move(n === 3 ? "done" : n === 1 ? "hypfb" : "pause");
    }
    on("close", () => finish(c.note));
    on("finish", () => {
      if (n === 1) {
        if (!ps.every((_, i) => c.p[i]?.trim()) || !c.hypothesis?.trim())
          return msg("5P 항목과 가설 한 개를 작성해 주세요.");
        finish(
          "다음 시간에는 이번 가설을 바탕으로 내담자의 이야기를 더 탐색해 보세요.",
        );
      } else if (n === 2) {
        if (!c.theory?.trim())
          return msg("선택한 이론에 근거해 개념화를 작성해 주세요.");
        task(async (current) => {
          let i = c.lens || 0;
          let note =
            connected.live || connected.gemini
              ? await ask("theory", {
                  lens: lenses[i],
                  theory: theories[i],
                  profile: p,
                  intake: intakeRows(p, ci),
                  fiveP: ps.map((q, k) => [q, c.p[k] || ""]),
                  hypothesis: c.hypothesis,
                  formulation: c.theory,
                  chat: c.chat.slice(-80),
                })
              : "[사례개념화 돌아보기]\n" +
                lenses[i] +
                "의 관점에서 아래 항목을 내담자의 실제 말과 연결했는지 살펴보세요.\n- " +
                theories[i].apply.join("\n- ") +
                "\n\n[3회기에서 확인할 것]\n내담자에게 이 이해가 맞는지 확인할 질문을 준비해 보세요.";
          if (current()) {
            c.ai = connected.live || connected.gemini;
            // OpenAI는 세 영역으로 나뉜 JSON을 돌려준다. 아니면(Gemini·예시) 글 그대로 쓴다.
            let review = null;
            try {
              review = JSON.parse(note);
            } catch {}
            c.review = validTheoryReview(review) ? review : null;
            c.note = c.review ? theoryReviewText(c.review) : note;
            move("review");
          }
        });
      } else {
        if (!c.develop?.trim()) return msg("새로 발전시킨 내용을 적어주세요.");
        finish(c.develop);
      }
    });
  }
  // 사례 개념화 한 회기의 아카이브 기록.
  function caseEntry(c, p, slot, h) {
    const n = h.session,
      lens = n >= 2 && Number.isInteger(c.lens) ? lenses[c.lens] : "";
    return {
      type: "case",
      slot,
      img: caseImg(slot),
      name: p[0],
      info: p[1],
      session: n,
      lens,
      chat: h.chat || [],
      work:
        n === 1
          ? [...ps.map((q, k) => [q, c.p[k] || ""]), ["나의 가설", c.hypothesis || ""]]
          : n === 2
            ? [["나의 사례개념화" + (lens ? " (" + lens + ")" : ""), c.theory || ""]]
            : [["발전시킨 개념화", c.develop || ""]],
      note: h.note || "",
      review: h.review || null,
    };
  }
  // 아카이브 기능 이전에 해 둔 연습도 한 번은 모아 온다.
  function seedArchive() {
    if (saved.archiveSeeded) return;
    const old = [];
    Object.entries(saved.micro || {}).forEach(([id, x]) => {
      const [i, j] = id.split("-").map(Number);
      if (!x?.done || !skills[i] || !validReview(x.review)) return;
      old.push({
        type: "micro",
        skill: i,
        ex: j,
        client: saved.microSets?.[i]?.clients[j]?.name || "",
        topic: x.topic || null,
        turns: x.turns || [],
        draft: x.draft,
        revision: x.revision,
        direct: x.direct,
        checks: x.checks || [],
        ai: x.ai,
        review: x.review,
        at: 0,
      });
    });
    Object.entries(saved.cases || {}).forEach(([slot, c]) => {
      const p = c.generated?.profile || people[slot];
      if (p)
        (c.history || []).forEach((h) =>
          old.push({ ...caseEntry(c, p, +slot, h), at: 0 }),
        );
    });
    saved.archive = [...old, ...(saved.archive || [])];
    saved.archiveSeeded = true;
    save();
  }
  let archiveTab = "all";
  function archiveView() {
    const all = (saved.archive || [])
        .map((e, i) => ({ ...e, i }))
        .sort((a, b) => b.at - a.at || b.i - a.i),
      micros = all.filter((e) => e.type === "micro"),
      cases = all.filter((e) => e.type === "case"),
      list = archiveTab === "micro" ? micros : archiveTab === "case" ? cases : all;
    const when = (t) =>
      t
        ? new Date(t).toLocaleString("ko-KR", {
            month: "long",
            day: "numeric",
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
          })
        : "이전 기록";
    const tab = (k, t, n) =>
      '<button class="arc-tab' +
      (archiveTab === k ? " on" : "") +
      '" data-tab="' +
      k +
      '" aria-pressed="' +
      (archiveTab === k) +
      '">' +
      t +
      " <small>" +
      n +
      "</small></button>";
    const chatLog = (chat, name) =>
      chat.length
        ? chat
            .map(
              (v) =>
                '<div class="bubble ' +
                (v.who === "me" ? "me" : "") +
                '"><b>' +
                (v.who === "me" ? "나" : esc(name)) +
                "</b>　" +
                esc(v.text) +
                "</div>",
            )
            .join("")
        : '<p class="muted">저장된 대화가 없어요.</p>';
    const item = (e) => {
      let head, body;
      if (e.type === "micro") {
        const s = skills[e.skill] || ["미시 기술"];
        head =
          '<span class="arc-kind micro">미시 기술</span><b>' +
          esc(s[0]) +
          "</b><span>" +
          esc(e.client || "축어록 " + (e.ex + 1)) +
          (e.topic?.topic ? " · " + esc(e.topic.topic) : "") +
          "</span>";
        body =
          '<h3>축어록</h3><div class="exchange">' +
          (e.turns || [])
            .map(
              (t, i) =>
                '<div class="turn ' +
                (i === 1 ? "counselor" : "") +
                '"><strong>' +
                (i === 1 ? "상담자" : "내담자") +
                "</strong><p>" +
                esc(t) +
                "</p></div>",
            )
            .join("") +
          "</div>" +
          (!e.direct && e.draft && e.draft !== e.revision
            ? '<h3>나의 초안</h3><p class="soft">' + esc(e.draft) + "</p>"
            : "") +
          feedbackView(e.review, e, e.skill);
      } else {
        head =
          '<span class="arc-kind case">사례 개념화</span><b>' +
          esc(e.name) +
          " · " +
          e.session +
          (e.hypfb ? "회기 가설 피드백" : "회기") +
          "</b><span>" +
          esc(e.info) +
          (e.lens ? " · " + esc(e.lens) : "") +
          "</span>";
        body =
          (e.hypfb
            ? ""
            : '<details class="arc-sub"><summary>상담 대화 보기 (' +
              (e.chat || []).length +
              "개 발화)</summary>" +
              chatLog(e.chat || [], e.name) +
              "</details>") +
          (e.work || [])
            .filter(([, v]) => String(v).trim())
            .map(([q, v]) => "<h3>" + esc(q) + '</h3><p class="soft">' + esc(v) + "</p>")
            .join("") +
          (validHypReview(e.hypReview)
            ? "<h3>AI 피드백</h3>" + hypReviewView(e.hypReview)
            : validTheoryReview(e.review)
            ? "<h3>AI 피드백</h3>" +
              theoryReviewView(e.review, e.lens)
                .replace(/<nav class="fb-nav"[\s\S]*?<\/nav>/, "")
                .replace(/ id="fb-\w+"/g, "")
            : e.note
              ? "<h3>" +
                (e.session === 2 ? "피드백" : "회기 메모") +
                '</h3><p class="soft">' +
                esc(e.note) +
                "</p>"
              : "");
      }
      return (
        '<details class="arc-item ' +
        e.type +
        '"><summary><time>' +
        when(e.at) +
        "</time>" +
        head +
        '</summary><div class="arc-body">' +
        body +
        "</div></details>"
      );
    };
    shell(
      '<section class="panel arc">' +
        bar("나의 수련 기록") +
        '<div class="inside"><div class="lead"><img class="avatar" src="/trainee.png" alt="" style="--pastel:#eee4d7"><div><span class="eyebrow">MY ARCHIVE</span><h1>나의 수련 기록</h1><p class="muted">받은 피드백과 연습한 내용이 시간순으로 모여 있어요. 기록은 이 브라우저에 저장됩니다.</p></div></div>' +
        '<div class="arc-stats"><div><b>' +
        micros.length +
        "</b><small>미시 기술 피드백</small></div><div><b>" +
        cases.length +
        "</b><small>상담 회기 기록</small></div><div><b>" +
        new Set(cases.map((e) => e.name)).size +
        "</b><small>만난 내담자</small></div></div>" +
        '<div class="arc-tabs" role="group" aria-label="기록 종류">' +
        tab("all", "전체", all.length) +
        tab("micro", "미시 기술", micros.length) +
        tab("case", "사례 개념화", cases.length) +
        "</div>" +
        (list.length
          ? '<div class="arc-list">' + list.map(item).join("") + "</div>"
          : '<p class="arc-empty">아직 모인 기록이 없어요.<br>미시 기술 피드백을 받거나 상담 회기를 마치면 여기에 쌓여요.</p>') +
        "</div></section>",
    );
    document.querySelectorAll("[data-tab]").forEach(
      (b) =>
        (b.onclick = () => {
          archiveTab = b.dataset.tab;
          render();
        }),
    );
  }
  function render() {
    if (screen === "micro") micro();
    else if (screen === "client") caseView();
    else if (screen === "archive") archiveView();
    else home();
  }
  async function init() {
    try {
      const list = await fetch("/checklists.json").then((r) => r.json());
      for (const skill of skills) {
        const lines = list[skill[0]];
        if (!Array.isArray(lines) || !lines.every((t) => typeof t === "string"))
          throw Error("체크리스트 형식을 확인하세요.");
        skill[4] = lines;
      }
      theories = await fetch("/theories.json").then((r) => r.json());
      if (
        !Array.isArray(theories) ||
        !theories.every(
          (t) => t.name && Array.isArray(t.sections) && Array.isArray(t.apply),
        )
      )
        throw Error("이론 파일(theories.json) 형식을 확인하세요.");
      lenses = theories.map((t) => t.name);
      topics = await fetch("/topics.json")
        .then((r) => r.json())
        .catch(() => ({}));
      const r = await fetch("/api/state");
      if (r.ok) {
        let a = await r.json();
        connected = a;
        key += "-" + a.user;
        saved = read();
      }
    } catch {}
    seedArchive();
    render();
  }
  init();
})();
