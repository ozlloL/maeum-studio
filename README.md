# 상담공방 · 직접 수정하는 배포판

기존 미니룸, 픽셀 캐릭터 6명, 미시 기술 카드와 손글씨 접수면접 기록지를 포함한 독립 실행 프로젝트입니다. 웹 화면과 서버를 한 번에 실행합니다. 기존 Sites 주소와 별도로 운영할 수 있습니다.

## 1. 내 컴퓨터에서 처음 실행하기 (Windows)

1. [Node.js](https://nodejs.org/)에서 22.13 이상인 LTS 버전을 설치합니다.
2. ZIP 파일의 **압축을 모두 풀고**, VS Code에서 **파일 → 폴더 열기**로 `package.json`과 `server.js`가 보이는 폴더를 엽니다.
3. **터미널 → 새 터미널**을 선택합니다. PowerShell에서 다음 두 줄을 실행합니다.

```powershell
Copy-Item .env.example .env
npm start
```

PowerShell이 npm 스크립트를 차단하면 `npm.cmd start`를 사용합니다. macOS에서는 첫 줄을 `cp .env.example .env`로 바꿉니다. 추가 패키지 설치 없이 실행됩니다.

4. 브라우저에서 **http://localhost:3000**을 엽니다. 키가 없어도 15개 예시 축어록, 체크리스트, 사례 작성 흐름을 볼 수 있습니다.
5. 종료는 터미널에서 **Ctrl+C**입니다. 포트 충돌 시 .env의 PORT를 3001로 바꾼 뒤 http://localhost:3001로 접속합니다.

## 2. AI 연결하기

.env 파일을 열고 등호 뒤에 직접 발급한 키를 붙여 넣은 다음 저장하고 서버를 재시작합니다. 키는 서버에서만 읽습니다. .env.example은 빈 양식입니다.

| 환경변수 | 사용하는 곳 |
| --- | --- |
| GEMINI_API_KEY | 3턴 축어록 생성, 미시 기술 피드백, 접수면접 기록지 생성, 텍스트 탐색 |
| OPENAI_API_KEY | 2회기 OpenAI Realtime 음성 역할극, 선택한 이론 기반 사례 피드백 |
| GEMINI_MODEL / OPENAI_REALTIME_MODEL / OPENAI_FEEDBACK_MODEL | 각 제공자 계정에서 사용할 모델 ID |
| STUDY_USERS | 배포 사이트 로그인 계정들. 아래 배포 설명 참조 |

키 발급은 [Google AI Studio](https://aistudio.google.com/apikey), [OpenAI Platform](https://platform.openai.com/api-keys)에서 진행합니다. 실제 호출에는 해당 계정의 결제·사용 한도 및 모델 접근 권한이 적용됩니다. 서버 터미널에 401/403이 나오면 키와 권한을, 404면 모델 이름을, 429면 한도를 확인합니다.

## 3. 내가 수정하는 곳

| 하고 싶은 일 | 수정 방법 |
| --- | --- |
| 체크리스트 직접 입력 | public/checklists.json에서 해당 기술의 따옴표 안 문장을 바꿉니다. 쉼표로 항목을 더하거나 줄입니다. 파일을 저장하고 페이지를 새로 고칩니다. |
| 미시 기술 내담자 3명·AI 피드백 (OpenAI) | OPENAI_API_KEY가 있으면 기술을 고를 때마다 새 내담자 3명이 생성되고, 피드백도 OpenAI가 작성합니다. 인물 생성 프롬프트는 config/micro-clients.md, 피드백 프롬프트는 config/micro-feedback.md에 자유롭게 씁니다. 저장하면 서버 재시작 없이 다음 요청부터 반영됩니다. 화면이 읽는 JSON 형식 지시는 서버(server.js의 microFormat)가 자동으로 덧붙입니다. 모델은 OPENAI_MICRO_MODEL(없으면 OPENAI_FEEDBACK_MODEL)로 바꿉니다. |
| 축어록 한 편 생성 (OpenAI 키가 없을 때) | 미시 기술 → 기술 선택 → 축어록 선택. Gemini 키가 있으면 처음 열 때 새 축어록이 자동으로 생성됩니다(생성 방식은 config/prompts.json의 transcript). 생성된 내담자–상담자–내담자 발화를 확인하고 초안을 작성합니다. |
| 사례 개념화 내담자 생성 (OpenAI) | OPENAI_API_KEY가 있으면 다섯 자리 각각을 처음 열 때 참고 사례 25명을 바탕으로 새 내담자와 접수면접 기록지가 만들어집니다. 프롬프트는 config/case-intake.md, 참고 사례는 config/reference-cases.md(미시 기술과 공유)입니다. 1회기 시작 전에는 [새 내담자로 바꾸기]로 다시 만들 수 있습니다. |
| 2회기 음성 내담자 (OpenAI Realtime) | 내담자 연기·목소리·감정 표현 프롬프트는 config/voice-client.md입니다. 저장하면 다음 입장부터 반영됩니다. 접수면접 기록과 이전 회기 대화 전체가 자동으로 함께 전달됩니다. 목소리는 내담자 성별에 따라 여성 marin, 남성 cedar이며 .env의 OPENAI_VOICE_FEMALE / OPENAI_VOICE_MALE로 바꿀 수 있습니다. |
| 미시 기술 모범 사례 2개 | 모범 사례 1(AI 피드백)은 OpenAI가 config/micro-feedback.md로, 모범 사례 2(슈퍼바이저 피드백)는 Gemini가 config/supervisor-example.md로 만듭니다. 두 키가 모두 있어야 2개가 나오고, GEMINI_API_KEY가 없거나 실패하면 모범 사례 1만 나옵니다. |
| 1·3회기 문자 대화 내담자 (OpenAI) | [말 건네기]를 누르면 OpenAI가 내담자로 답합니다. 프롬프트는 config/text-client.md이고, 접수 기록·이전 회기 대화·config/personas.json의 인물별 페르소나가 함께 전달됩니다. 모델은 OPENAI_DIALOGUE_MODEL(없으면 OPENAI_FEEDBACK_MODEL)로 바꿉니다. |
| 2회기 전 가설 피드백 (OpenAI) | 2회기 시작 전에 접수 기록 활용과 1회기 5P·가설에 대한 피드백이 나옵니다. 프롬프트는 config/hypothesis-feedback.md입니다. |
| 라이브 대화 시간 | 한 회기당 20분입니다. public/app.js의 LIVE_LIMIT 값으로 바꿉니다. |
| 다섯 사례의 접수 기록 생성 (OpenAI 키가 없을 때) | 사례 개념화 → 인물 선택. Gemini 키가 있으면 처음 열 때 접수면접 기록지가 자동으로 생성됩니다(config/prompts.json의 intake). 가명, 호소 문제, 기록 내용과 후속 상담 맥락에 함께 반영됩니다. 캐릭터 이미지는 선택한 인물 슬롯의 것을 사용합니다. |
| 전체 학습자에게 적용할 프롬프트 변경 | config/prompts.json을 수정한 뒤 서버를 재시작합니다. transcript는 축어록, intake는 기록지, dialogue는 문자 대화, feedback은 미시 기술 평가, theory는 이론 기반 평가입니다. JSON 응답을 요구하는 항목의 필드 이름은 유지합니다. 인물별 음성 페르소나는 config/personas.json(1~5번 인물 순서)에 적습니다. |
| 픽셀 상담실·인물 교체 | public/room.png는 상담실, person0.png~person4.png는 내담자, trainee.png는 수련생입니다. 같은 이름으로 파일을 교체합니다. |
| 색상·카드·손글씨 변경 | public/theme.css를 수정합니다. 손글씨 파일과 사용 허가 문구는 public/fonts에 있습니다. |
| 연습 순서·문구 수정 | public/app.js. micro는 미시 기술, caseView는 사례 진행, voiceRoom과 startVoice는 음성 화면·연결을 담당합니다. 서버 API는 server.js에 있습니다. |

체크리스트 배열 예시 (전체 파일 안에서 해당 항목만 수정)

```json
"개방형 질문": [
  "내담자가 자신의 경험을 자유롭게 설명할 수 있는가?",
  "한 번에 한 가지 질문만 했는가?",
  "직전 내담자 발화와 연결되는가?"
]
```

접수 기록 생성 예시: “28세 초임 교사. 동료에게 도움을 요청하기 어려워 업무를 혼자 떠안는다. 주호소는 본인의 말로 쓰고, 최근 한 달의 경과·이전 상담·보호 요인·면담 중 관찰한 행동을 구분해 줘.”

## 4. 상담이 이어지는 방식

1. 1회기는 기록지 검토 → 탐색 → 5P와 가설 하나 작성 → 회기 종료입니다.
2. 상담실로 돌아와 같은 인물을 골라 2회기를 시작합니다. OpenAI 키가 있으면 픽셀 상담실에서 ‘마이크 켜고 입장’을 누르고 권한을 허용합니다. 상담자가 먼저 말을 걸면 내담자가 음성으로 응답합니다. 마지막 답변이 끝난 뒤 이론 선택으로 이동합니다. 마이크는 localhost 또는 HTTPS 주소에서 사용합니다.
3. 네 개 이론 렌즈 중 한 개를 선택하고 자신의 사례개념화를 작성합니다. OpenAI 피드백에는 접수 내용, 5P, 본인의 가설, 대화, 선택한 이론과 작성안이 함께 사용됩니다. OpenAI 키 없이 Gemini만 있으면 텍스트 이론 피드백을 Gemini로 생성합니다.
4. 3회기에서 전 회기의 피드백을 참고해 개념화를 발전시킵니다. 입력값·생성본·텍스트 전사는 해당 계정의 **해당 브라우저**에 저장됩니다. 서버의 공용 사례 목록이나 여러 기기 간 진도 동기화가 필요한 경우 별도 데이터베이스를 연결해야 합니다. 연습에는 가상 사례를 사용하세요.

## 5. 인터넷에 배포하기 (GitHub + Render)

1. GitHub에 본인 저장소를 만들고 압축을 푼 **프로젝트 내용**을 등록합니다. 저장소 첫 화면에서 package.json이 보이도록 올립니다. .env는 컴퓨터에만 두고, 공개 저장소에도 올릴 수 있는 빈 .env.example만 포함합니다. GitHub Desktop을 사용하면 .gitignore 설정이 적용됩니다.
2. [Render](https://dashboard.render.com/)에서 **New → Web Service**를 선택하고 저장소를 연결합니다. Node 런타임을 선택합니다. Root Directory는 package.json이 저장소 최상위에 있으면 비워 둡니다.
3. **Build Command**에 `npm ci`, **Start Command**에 `npm start`를 입력합니다.
4. Environment에 GEMINI_API_KEY, OPENAI_API_KEY를 각각 입력합니다. NODE_ENV는 production으로 설정합니다. 필요하면 모델 변수도 추가합니다. PORT는 호스팅 서비스가 지정하는 값을 사용합니다.
5. STUDY_USERS에 사용할 계정 정보를 JSON으로 지정합니다. 형식은 `{"trainee01":"직접 정한 긴 비밀번호","trainee02":"별도의 긴 비밀번호"}`입니다. 예시 문구를 실제 비밀번호로 바꿉니다. 접속 시 브라우저 로그인 창이 열립니다. 혼자 쓰면 한 계정으로 충분합니다.
6. **Deploy Web Service**를 누릅니다. 배포 완료 후 Render의 HTTPS 주소에서 로그인 → 예시 연습 → 실제 API 생성 → 마이크 대화 순으로 확인합니다. 이후 프로젝트 파일을 수정하고 같은 브랜치에 푸시하면 자동 배포 설정에 따라 반영됩니다.

공식 안내: [Render Node 배포](https://render.com/docs/deploy-node-express-app) · [OpenAI Realtime WebRTC](https://developers.openai.com/api/docs/guides/realtime-webrtc) · [Gemini generateContent](https://ai.google.dev/api/generate-content).
