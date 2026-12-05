# GitHub 및 Render 업데이트 순서

## A. 기존 GitHub 저장소에 새 버전 올리기

1. GitHub에 로그인하고 기존 `ball-arena-online` 저장소를 엽니다.
2. 이 ZIP을 PC에 압축 해제합니다.
3. GitHub 저장소에서 기존 파일을 V2 파일로 교체하거나, 업로드 화면에 V2의 전체 파일을 끌어다 놓습니다.
4. 폴더 구조를 확인합니다. 다음 구조가 되어야 합니다.

```text
ball-arena-online/
  server.js
  package.json
  render.yaml
  .gitignore
  README-KO.md
  START-HERE-KO.md
  STEP-BY-STEP-KO.md
  GAME-VARIABLES-KO.md
  TEST-REPORT-KO.md
  START-LOCAL.bat
  public/
    index.html
```

5. 업로드가 끝나면 `Commit changes`를 누릅니다.

**주의:** `public/index.html`을 저장소의 최상위 폴더로 옮기면 안 됩니다. 반드시 `public` 폴더 안에 있어야 합니다. 기존 서버 파일만 두고 `index.html`만 바꾸면 3명·4명 온라인 방이 지원되지 않습니다.

## B. Render에서 자동 배포 확인

1. `https://dashboard.render.com/`에 로그인합니다.
2. 기존 `ball-arena-online` 서비스를 엽니다.
3. `Events` 또는 `Deploys` 항목에서 새 배포가 시작됐는지 확인합니다.
4. 배포 상태가 `Live`가 될 때까지 기다립니다.
5. 기존 서비스 URL을 열어 게임을 확인합니다.

GitHub와 Render가 연결되어 있으면 새 커밋 후 자동 배포됩니다. 자동 배포가 시작되지 않는 경우 서비스 설정의 연결 저장소와 자동 배포 설정을 확인하세요.

## C. 온라인 모드 테스트

- 기본 모드: 방장 1명 + 참가자 1명
- 1대1대1: 방장 1명 + 참가자 2명
- 2대2: 방장 1명 + 참가자 3명

모든 참가자가 같은 모드 및 매치 종류를 선택해야 합니다. 참가 인원이 모이면 각자 능력, 스탯, 방향을 확정합니다. 방장 브라우저가 전투 물리를 계산하고 나머지 참가자에게 상태를 중계합니다.

## D. 로컬에서 서버 실행

1. PC에 Node.js 20 이상을 설치합니다.
2. `START-LOCAL.bat`을 실행합니다.
3. 검은 창에 `BALL ARENA ONLINE listening on 3000`이 표시되는지 확인합니다.
4. `http://localhost:3000`을 엽니다.

검은 창을 닫으면 로컬 서버가 종료됩니다. Render 배포 서버는 이와 별개입니다.
