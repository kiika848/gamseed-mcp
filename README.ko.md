# Gamseed MCP

[日本語](README.md) | [English](README.en.md) | [简体中文](README.zh-CN.md) | 한국어 | [Español](README.es.md)

AI 채팅 안에서 브라우저 게임을 **찾아 플레이**하고, 직접 **만들어 공개**할 수도 있습니다. 둘 다 이 플러그인 하나에 들어 있습니다.
[Gamseed](https://gamseed.store)는 게임 아이디어를 직접 플레이할 수 있는 형태로 공유하는 곳입니다.

Claude뿐 아니라 MCP(AI 앱에 도구를 연결하는 공통 방식)를 지원하는 다른 LLM 앱에서도 사용할 수 있습니다. 이 저장소에는 연결 설정, Claude 플러그인, 고쳐서 쓸 수 있는 게임 템플릿이 들어 있습니다.

## 바로 플레이하기

가입도 로그인도 필요 없습니다. 사용하는 AI 앱(Claude, ChatGPT, Codex, Cursor 등)에 다음 한 줄을 붙여 넣으세요.

```
https://gamseed.store/agent-setup/prompt.md 를 읽고 그 절차대로 진행해서 Gamseed 게임을 플레이할 수 있게 해 줘.
```

AI가 [설정 안내](https://gamseed.store/agent-setup/prompt.md)를 읽고 연결부터 안내합니다. 연결되면 이렇게 부탁하세요.

> Gamseed에서 짧게 즐길 수 있는 게임을 찾아 줘.

대화 안에 화면을 띄울 수 있는 앱에서는 그대로 플레이할 수 있습니다. 화면이 나오지 않는 앱이나 대화 안에서 실행되지 않는 작품은 브라우저에서 플레이할 링크를 보내 줍니다. 대화 안의 저장 데이터는 남지 않습니다. 다른 앱은 [연결 방법](#연결-방법)을 보세요.

## 3단계로 만드는 첫 게임

1. **준비하기**(처음 한 번만): [개발자 화면](https://gamseed.store/studio)에 로그인해 이용약관에 동의하고, 그곳에서 첫 작품을 만듭니다. 초대 코드는 필요 없습니다. 인증 앱 등록은 첫 작품이 공개된 뒤에 요청됩니다. 개발자 화면은 현재 일본어로만 제공됩니다.
2. **연결하기**: 사용하는 AI 앱에 Gamseed를 추가합니다([연결 방법](#연결-방법)).
3. **부탁하기**: 다음 문장을 보냅니다.

   > Gamseed에 올릴 첫 게임을 만들어 줘.

준비가 끝나기 전에도 게임 제작은 시작할 수 있습니다.

## 게임 템플릿

모두 파일 하나로 되어 있고 탭만으로 플레이할 수 있습니다. 저장 기능과 일본어·영어 전환도 들어 있습니다. 내려받아 브라우저로 열면 바로 플레이할 수 있습니다. 파일을 AI에게 주고 고쳐 달라고 부탁해 보세요.

| 템플릿 | 게임 내용 |
|---|---|
| [피하기](templates/dodge/index.html) | 손가락으로 움직여 30초 동안 버티기 |
| [멈추기](templates/timing/index.html) | 움직이는 바늘을 초록색 구간에 딱 멈추기 |
| [퍼즐](templates/puzzle/index.html) | 누르면 옆 칸도 함께 바뀌는 불을 모두 끄기 |

## 연결 방법

다음 한 줄을 붙여 넣으면 AI가 연결부터 안내합니다.

```
https://gamseed.store/agent-setup/prompt.md 를 읽고 그 절차대로 진행해서 내 게임을 Gamseed에 올릴 수 있게 해 줘.
```

직접 설정하려면 다음 값을 사용하세요. 어떤 앱이든 입력하는 값은 같습니다. 필요한 쪽만 추가해도 되고, 둘 다 추가해도 됩니다.

| 항목 | 플레이 | 만들어 공개 |
|---|---|---|
| 이름 | `gamseed-play` | `gamseed` |
| 종류 | 원격 MCP 서버(Streamable HTTP) | 원격 MCP 서버(Streamable HTTP) |
| URL | `https://api.gamseed.store/mcp/play` | `https://api.gamseed.store/mcp` |
| 인증 | 없음 | OAuth(브라우저에서 Gamseed에 로그인) |

`gamseed`를 연결하면 브라우저가 열립니다. Gamseed에 로그인하고, 인증 앱의 코드를 요구하면 입력한 뒤 「許可する」(허용)를 누릅니다. **직접 연결을 시작했을 때만 허용하세요.** 다른 사람이 보낸 링크로 이 화면이 열렸다면 닫아 주세요.

### Claude Code

아래 내용을 그대로 붙여 넣으면 Claude가 플러그인을 설치합니다. 플레이와 제작 연결, 스킬, 템플릿, 업로드 전 검사가 함께 설치됩니다.

```
다음 두 명령을 순서대로 실행해서 Gamseed 플러그인을 설치해 줘.
claude plugin marketplace add kiika848/gamseed-mcp
claude plugin install gamseed@gamseed
```

그런 다음 Claude Code를 다시 엽니다. 플레이만 한다면 이것으로 충분합니다. 만들어 공개하려면 `/mcp`를 열고 `gamseed`를 선택해 로그인합니다.

### claude.ai

다음 URL을 복사해, claude.ai에 로그인한 컴퓨터 브라우저의 **주소창에 붙여 넣어** 엽니다. 이름과 URL이 입력된 추가 화면이 나오면 확인하고 추가를 누르세요. 링크로 누르면 이름과 URL이 사라질 수 있습니다.

플레이:

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gamseed%20Play&connectorUrl=https%3A%2F%2Fapi.gamseed.store%2Fmcp%2Fplay
```

만들어 공개(추가한 뒤 연결을 눌러 로그인합니다):

```
https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Gamseed&connectorUrl=https%3A%2F%2Fapi.gamseed.store%2Fmcp
```

추가 화면이 열리지 않거나 이름과 URL이 비어 있으면 [커넥터 화면](https://claude.ai/customize/connectors)에서 추가 → 사용자 지정 커넥터 추가를 선택하고, 위 표의 이름과 URL을 입력하세요.

Free 요금제에서는 사용자 지정 커넥터를 하나만 추가할 수 있습니다. 스킬과 템플릿도 쓰려면 [플러그인 페이지](https://claude.ai/customize/plugins)에서 이 저장소를 마켓플레이스로 추가하세요.

### 그 밖의 LLM 앱

원격 MCP 서버를 추가할 수 있는 앱이라면 연결할 수 있습니다. 앱이나 요금제에 따라 추가하지 못할 수도 있습니다.

1. 앱 설정에서 위 표의 값으로 MCP 서버(커넥터)를 추가합니다. 메뉴 이름은 앱마다 다르므로, 잘 모르겠으면 그 AI에게 "이 앱에 MCP 서버를 추가하는 방법을 알려 줘"라고 물어보세요.
2. 플레이만 한다면 여기서 끝입니다. 만들어 공개하려면 [개발자 화면](https://gamseed.store/studio)의 「Claude との接続」(연결 관리)을 엽니다. Claude 이외의 앱도 여기에 표시됩니다.
3. 앱의 이름과 제공자를 확인하고 「使えるようにする」(사용 허용)를 누릅니다. 누르기 전에는 도구를 사용할 수 없습니다. 모르는 앱이 있으면 연결을 취소하세요.

3단계는 나를 사칭한 앱이 내 작품을 바꾸지 못하게 하기 위한 것입니다.

## 부탁하는 방법

> Gamseed에서 3분 정도면 끝나는 퍼즐을 찾아 줘.

> 30초면 끝나는 피하기 게임을 만들어서 Gamseed에 공개해 줘.

> 이 HTML 게임을 Gamseed에 올리고 테스트 플레이 링크를 줘.

> 아까 그 게임, 2단계가 너무 어려우니 고쳐서 다시 올려 줘.

> "Tap Counter"를 일단 비공개로 바꿔 줘.

SDK 사용법만 보고 싶다면 작은 예제 [examples/tap-counter](examples/tap-counter/index.html)를 참고하세요.

## 업로드 전 검사

자동 검사에서 떨어지는 문제(SDK 불러오기 누락, 외부 파일, 잘못된 파일 이름 등)를 올리기 전에 찾아냅니다. Node 18 이상이 필요하며, 아무것도 전송하지 않습니다. Claude Code 플러그인을 쓰면 AI가 대신 실행합니다. 결과는 일본어로 표시됩니다.

```
node skills/publish-game/scripts/check-game.mjs path/to/game
```

## 할 수 있는 일과 할 수 없는 일

| AI에게 부탁할 수 있는 일 | Gamseed 개발자 화면에서 하는 일 |
|---|---|
| 공개 중인 게임을 찾아 플레이하기 | 저장 데이터 남기기(브라우저에서 플레이) |
| 작품을 만들고 게임을 올려 공개하기 | 공개 중인 작품의 빌드 교체하기(인증 앱의 6자리 코드 필요) |
| 이미지와 소리가 있는 게임, Unity·Godot 웹 내보내기 올리기(셸과 Node를 쓸 수 있는 환경만) | 자동 검사에서 떨어진 이유 보기 |
| 이미지와 트레일러 넣기 | 비공개 작품의 내용 고치기 |
| 스토어 문구, AI 사용 신고, 연령 등급, 탭만으로 플레이 가능한지 입력하기 | 스튜디오 만들기, 연결 취소하기 |
| 공개 중인 작품을 비공개로 바꾸기, 직접 비공개로 바꾼 작품을 다시 공개하기(소유자와 관리자만) | Claude 이외의 앱 사용 허용하기 |

**빌드를 확정하면 자동 검사를 통과하는 대로 바로 공개됩니다.** AI에게는 확정, 비공개 전환, 재공개 전에 사용자에게 확인하도록 안내하고 있지만, 확인 질문이 반드시 나온다는 보장은 없습니다. 운영자가 중지한 작품은 다시 공개할 수 없습니다.

## 연결 취소

[개발자 화면](https://gamseed.store/studio)의 「Claude との接続」(연결 관리)에서 취소할 수 있습니다. Gamseed에서 로그아웃하는 것만으로는 연결이 끊어지지 않습니다.

## 문제가 생겼을 때

자주 있는 원인과 해결 방법은 [문제 해결 목록](skills/publish-game/references/troubleshooting.md)(일본어)에 있습니다.

그래도 해결되지 않으면 [Issues](https://github.com/kiika848/gamseed-mcp/issues)에 사용하는 앱 이름과 함께 적어 주세요. 토큰, 인증 코드, 이메일 주소는 적지 마세요.

## 약관과 라이선스

- 올리는 작품에는 Gamseed의 [이용약관](https://gamseed.store/terms), [게시 가이드라인](https://gamseed.store/guidelines), [개인정보 처리방침](https://gamseed.store/privacy)이 적용됩니다.
- 이 저장소의 내용은 [MIT 라이선스](LICENSE)입니다. Gamseed 서비스 자체는 포함하지 않습니다.
