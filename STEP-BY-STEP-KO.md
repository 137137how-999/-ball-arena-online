# BALL ARENA ONLINE — 처음부터 배포까지 (윈도우)

## 준비물
- Windows PC
- 인터넷 연결
- Node.js 20 이상
- GitHub 계정
- Render 계정

## A. 내 PC에서 먼저 실행
1. `BALL-ARENA-ONLINE-FULL-SETUP.zip`을 내려받습니다.
2. ZIP 파일을 마우스 오른쪽 클릭 → `압축 풀기`를 선택합니다.
3. 압축을 푼 `BALL-ARENA-ONLINE` 폴더를 엽니다.
4. `START-LOCAL.bat`을 더블클릭합니다.
5. 검은 창에 `BALL ARENA ONLINE listening on 3000` 문구가 뜨면 서버가 켜진 것입니다.
6. 브라우저 주소창에 `http://localhost:3000`을 입력합니다.
7. 게임 홈에서 `ONLINE 1 VS 1`을 누릅니다.
8. 서버 주소 입력칸은 비워둡니다.
9. `방 만들기`를 누르고 표시된 5자리 코드를 복사합니다.
10. 같은 PC의 다른 브라우저 창에서 `http://localhost:3000`을 엽니다.
11. `ONLINE 1 VS 1` → 방 코드 입력 → `방 참가`를 누릅니다.
12. 두 창 모두 각자 능력 2개 선택 → 스탯 배분 합계 100% → 발사 방향 확정을 합니다.
13. 두 명 모두 설정하면 전투가 자동으로 시작됩니다.

주의: 이 로컬 테스트는 같은 컴퓨터의 두 브라우저 창을 사용합니다. 다른 PC가 같은 Wi-Fi에서 접속하려면 호스트 PC의 IPv4 주소를 `ipconfig`로 확인한 뒤 `http://IPv4주소:3000`으로 접속하고, Windows 방화벽이 물으면 개인 네트워크에서 Node.js를 허용합니다.

## B. GitHub에 업로드
1. https://github.com 에 접속해 로그인합니다.
2. 우측 위 `+` → `New repository`를 누릅니다.
3. Repository name에 아래 값을 입력합니다.

   `ball-arena-online`

4. Public 또는 Private 중 원하는 것을 고릅니다. Private를 선택해도 Render 연결은 가능합니다.
5. `Add a README file`은 체크하지 않고 `Create repository`를 누릅니다.
6. 새 저장소 화면에서 `Add file` → `Upload files`를 누릅니다.
7. 압축을 푼 `BALL-ARENA-ONLINE` 폴더를 엽니다.
8. 폴더 안의 파일과 `public` 폴더를 업로드 영역으로 끌어 놓습니다. ZIP 파일 자체를 올리면 안 됩니다.
9. 업로드 목록에 다음 구조가 보이는지 확인합니다.

   - `.gitignore`
   - `README-KO.md`
   - `GAME-VARIABLES-KO.md`
   - `START-LOCAL.bat`
   - `package.json`
   - `render.yaml`
   - `server.js`
   - `public/index.html`

10. Commit message에 `Upload BALL ARENA online project`를 입력합니다.
11. `Commit changes`를 눌러 업로드합니다.

GitHub 업로드 페이지는 파일/폴더 드래그 앤 드롭과 한 번에 100개까지의 파일 업로드를 지원합니다. 파일을 루트에 올리고 `public/index.html`의 폴더 구조는 유지합니다.

## C. Render에서 무료 서버 생성
1. https://render.com 에 접속해 로그인합니다.
2. Render Dashboard에서 `New +`를 누릅니다.
3. `Blueprint`를 선택합니다.
4. GitHub 연결 화면에서 권한을 승인합니다.
5. `ball-arena-online` 저장소를 선택합니다.
6. Render가 저장소의 `render.yaml`을 읽어 서비스를 미리 보여줍니다.
7. 서비스 설정이 아래와 일치하는지 확인합니다.

   - Name: `ball-arena-online`
   - Type: `web`
   - Runtime: `node`
   - Region: `singapore`
   - Plan: `free`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check: `/health`

8. `Apply` 또는 `Deploy`를 눌러 배포합니다.
9. 배포 로그 마지막 부분에 `BALL ARENA ONLINE listening on`과 비슷한 시작 문구가 나오는지 확인합니다.
10. 서비스 페이지의 `https://...onrender.com` 주소를 누릅니다.
11. 게임 온라인 메뉴의 서버 주소는 비워둡니다. 웹페이지가 같은 주소의 `wss://` 서버에 자동 연결합니다.

수동 환경변수는 필요하지 않습니다. Render가 제공하는 `PORT`를 자동으로 읽고, 내 PC에서는 기본 포트 3000을 사용합니다.

## D. 친구와 실제 인터넷 대전
1. 친구에게 Render의 `https://...onrender.com` 주소를 보냅니다.
2. 둘 다 그 주소를 엽니다.
3. 한 명은 `방 만들기`를 눌러 5자리 코드를 만듭니다.
4. 다른 한 명은 같은 주소에서 해당 코드를 넣고 `방 참가`를 누릅니다.
5. 각자 스킬·스탯·방향 설정을 마치면 전투가 시작됩니다.

## E. 오류가 나면
- `Cannot GET /`: `public/index.html`이 아니라 루트에 index.html이 놓였을 가능성이 있습니다. 반드시 `public/index.html`이어야 합니다.
- `Application failed to respond`: Render의 Deploy Logs를 열고 Node 시작 오류를 확인합니다.
- 서버 연결 실패: Render 배포가 Live인지, 주소가 `https://`인지, 서버 주소 입력칸이 비어 있는지 확인합니다.
- 방 코드가 가득 참: 방에 이미 두 명이 있습니다. 새 방을 만듭니다.
- 15분 이상 방치한 뒤 끊김: 무료 서비스가 절전 또는 재시작됐을 수 있으므로 새로고침 후 새 방을 만듭니다.
- 방장(PLAYER 1)이 나가면 게임 진행이 중단됩니다. 현재 버전은 재접속 복구 기능이 없습니다.

## 무료 플랜 주의
Render 무료 웹 서비스는 15분 동안 들어오는 HTTP 요청이나 WebSocket 메시지가 없으면 절전될 수 있습니다. 절전 후 새 요청이 오면 깨어나는 데 약 1분이 걸릴 수 있습니다. 연결되어 있는 클라이언트는 30초마다 작은 heartbeat 메시지를 보내도록 되어 있습니다. 무료 플랜의 시간/대역폭 제한은 Render 대시보드에서 확인합니다.
