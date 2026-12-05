# BALL ARENA ONLINE — 여기부터 시작

이 묶음은 기존 BALL ARENA HTML과 온라인 1대1용 서버를 한 프로젝트로 합친 것입니다. 소스 코드를 직접 복사해 붙일 필요가 없습니다. ZIP을 풀고 `START-LOCAL.bat`을 실행하면 로컬 테스트를 할 수 있습니다.

## 0. 준비물

- Windows PC
- 인터넷 연결
- Node.js 20 이상: https://nodejs.org/
- GitHub 계정: https://github.com/
- Render 계정: https://render.com/

## 1. ZIP 압축 풀기

1. `BALL-ARENA-ONLINE-FULL-SETUP.zip`을 다운로드합니다.
2. 파일을 마우스 오른쪽 버튼으로 누르고 `압축 풀기`를 선택합니다.
3. 압축 해제된 `BALL-ARENA-ONLINE` 폴더를 엽니다.
4. 폴더 안에 `server.js`, `package.json`, `render.yaml`, `START-LOCAL.bat`, `public` 폴더가 있는지 확인합니다.

## 2. Node.js 설치

1. https://nodejs.org/ 에 접속합니다.
2. LTS 버전을 다운로드해 설치합니다.
3. 설치 옵션은 기본값을 유지합니다.
4. 설치가 끝나면 `START-LOCAL.bat`을 더블클릭합니다.

이 프로젝트는 외부 npm 패키지를 사용하지 않습니다. 로컬 실행을 위해 별도로 코드를 복사하거나 `npm install`을 직접 실행할 필요가 없습니다.

## 3. 내 PC에서 작동 확인

1. `START-LOCAL.bat`을 더블클릭합니다.
2. 검은 창에 `BALL ARENA ONLINE listening on 3000`이 표시되면 서버가 켜진 것입니다.
3. 검은 창을 닫지 말고 브라우저에서 http://localhost:3000 을 엽니다.
4. 게임 홈에서 `ONLINE 1 VS 1`을 누릅니다.
5. 서버 주소 입력칸은 비워 둡니다.
6. `방 만들기`를 누르고 표시된 5자리 코드를 확인합니다.
7. 같은 PC에서 다른 브라우저 또는 시크릿 창을 열어 http://localhost:3000 으로 접속합니다.
8. `ONLINE 1 VS 1`을 누르고 방 코드를 입력한 다음 `방 참가`를 누릅니다.
9. 양쪽에서 각자 스킬 2개를 고르고, 스탯 비율 합계가 100%가 되게 배분하고, 발사 방향을 확정합니다.
10. 양쪽 설정이 도착하면 방장(PLAYER 1)이 전투를 시작하고 PLAYER 2는 전투 상태를 받아 표시합니다.

로컬 테스트는 한 PC의 두 브라우저 창으로 먼저 확인합니다. 이 테스트가 성공하면 인터넷 배포를 진행합니다.

## 4. GitHub 저장소 만들기

1. https://github.com/ 에 로그인합니다.
2. 오른쪽 위 `+`를 누르고 `New repository`를 선택합니다.
3. 저장소 이름에 `ball-arena-online`을 입력합니다.
4. `Public` 또는 `Private` 중 선택합니다. 공개 저장소에는 게임 코드가 누구에게나 보입니다. 비공개를 선택해도 Render 계정 연결 권한을 주면 배포할 수 있습니다.
5. `Add a README file`은 체크하지 않고 `Create repository`를 누릅니다.
6. 새 저장소 화면에서 `Add file` → `Upload files`를 선택합니다.
7. 압축을 푼 `BALL-ARENA-ONLINE` 폴더 안으로 들어갑니다.
8. 그 안의 파일들과 `public` 폴더를 업로드 영역으로 끌어 놓습니다. ZIP 파일 자체를 올리지 않습니다.
9. 저장소 최상위에 아래처럼 보여야 합니다.

```text
.gitignore
GAME-VARIABLES-KO.md
README-KO.md
START-HERE-KO.md
START-LOCAL.bat
STEP-BY-STEP-KO.md
package.json
render.yaml
server.js
public/
  index.html
```

10. Commit message에 `Upload BALL ARENA online`을 입력하고 `Commit changes`를 누릅니다.

## 5. Render 무료 웹 서비스 배포

1. https://render.com/ 에 로그인합니다.
2. Dashboard에서 `New +` → `Blueprint`를 선택합니다.
3. GitHub 연결 권한을 승인합니다.
4. `ball-arena-online` 저장소 옆의 `Connect`를 누릅니다.
5. Render가 저장소 최상위의 `render.yaml`을 읽습니다.
6. 생성될 서비스 설정을 확인합니다.

| Render 항목 | 값 |
|---|---|
| Name | `ball-arena-online` |
| Type | `web` |
| Runtime | `node` |
| Region | `singapore` |
| Instance Plan | `free` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Health Check | `/health` |

7. 값이 맞으면 `Deploy Blueprint` 또는 `Apply`를 누릅니다.
8. 배포 로그에 `BALL ARENA ONLINE listening on`이 표시되고 서비스 상태가 `Live`가 될 때까지 확인합니다.
9. 서비스의 `https://...onrender.com` 주소를 엽니다.
10. 게임의 온라인 메뉴에서 서버 주소 입력칸은 비워 둡니다. HTTPS 사이트에서는 같은 호스트의 `wss://` 주소로 자동 연결합니다.

수동 환경변수는 필요하지 않습니다. Render가 `PORT`를 전달하고, 내 PC에서는 기본 포트 3000을 사용합니다. 이 프로젝트는 외부 패키지 의존성이 없지만 Render 빌드 설정의 `npm install`은 그대로 둡니다.

## 6. 친구와 다른 장소에서 접속

1. Render에서 받은 `https://...onrender.com` 주소를 친구에게 보냅니다.
2. 두 명 모두 같은 주소에 접속합니다.
3. 한 명이 `방 만들기`를 눌러 5자리 코드를 만듭니다.
4. 친구는 같은 웹사이트에서 그 코드를 넣고 `방 참가`를 누릅니다.
5. 각자 스킬, 스탯, 방향을 설정합니다.
6. 모두 설정하면 전투가 시작됩니다.

## 7. Render 무료 플랜 주의

- Render 무료 웹 서비스는 15분 동안 인바운드 HTTP 요청이나 WebSocket 메시지가 없으면 절전됩니다.
- 새 접속이 들어오면 다시 켜지며, 약 1분 걸릴 수 있습니다.
- 이 게임은 연결된 플레이어가 30초마다 작은 heartbeat를 보내지만, 플레이어가 전혀 접속하지 않은 상태에서 영구적으로 서버가 깨어 있도록 보장하지 않습니다.
- Free 인스턴스는 워크스페이스당 월 750시간의 무료 인스턴스 시간이 포함됩니다. 대역폭과 빌드 시간에도 별도 무료 사용량 한도가 있습니다.
- 무료 인스턴스는 재시작/절전 시 로컬 파일 변경사항이 사라질 수 있습니다. 이 게임은 경기 상태를 디스크에 저장하지 않으며, 방장 연결이 끊기면 현재 매치는 종료됩니다.
- 결제나 유료 인스턴스 업그레이드를 하지 않고 무료 플랜만 사용하려면 Render 대시보드에서 `Free`가 선택됐는지 확인하고, 사용량 페이지도 확인합니다.

## 8. 온라인 동기화 구조

- 처음 입장한 사람은 PLAYER 1(방장), 두 번째는 PLAYER 2가 됩니다.
- 양쪽은 각자 라운드별 스킬 2개, 스탯 비율 3개, 발사 방향을 설정합니다.
- 각 플레이어의 설정은 `roundConfig`로 상대에게 전달됩니다.
- PLAYER 1만 기존 물리 루프를 실행합니다.
- PLAYER 1은 전체 게임 상태를 50ms마다(초당 약 20회) `battleState`로 보냅니다.
- PLAYER 2는 독립 물리 계산을 하지 않고 스냅샷을 화면에 표시합니다.
- 라운드 시작과 종료, 점수는 방장 메시지로 전달됩니다.

이 방식은 친구와 하는 캐주얼 1대1을 위한 방장 권한 방식입니다. 전용 서버가 물리를 계산하는 구조가 아니므로 PLAYER 1의 컴퓨터와 네트워크 상태가 게임 품질에 영향을 줍니다. 재접속 복구, 계정, 매치메이킹, 전용 서버 안티치트는 포함하지 않습니다.

## 9. 오류가 나면

- `START-LOCAL.bat`이 바로 닫힘: Node.js 20 이상 설치 여부를 확인합니다. 실행 중 보이는 오류가 있으면 검은 창 화면을 캡처합니다.
- `localhost:3000` 접속 실패: 검은 서버 창이 켜져 있는지, 3000 포트를 다른 프로그램이 사용 중인지 확인합니다.
- Render에서 `Cannot GET /`: GitHub에서 `public/index.html` 위치를 확인합니다.
- Render 상태가 `Failed`: 서비스의 Deploy Logs에서 가장 아래쪽 오류를 확인합니다.
- 친구가 방에 못 들어옴: 두 명이 같은 Render URL을 사용하는지, 방 코드 5자리가 정확한지 확인합니다.
- 상대 연결이 끊김: 현재 버전은 재접속 복구가 없습니다. 새 방을 만들어 다시 접속합니다.

## 10. 변수와 계산식

### 스탯 배분

`S = speed 퍼센트`, `D = damage 퍼센트`, `H = hp 퍼센트`이며 각각 정수 0~100이고 항상 `S + D + H = 100`이어야 합니다.

- 속도 내부 수치: `speedStat = 2 × S` (0~200)
- 기본 이동 속도: `baseSpeed = 2.8 + 0.018 × speedStat = 2.8 + 0.036 × S` (2.8~6.4)
- 공격 내부 수치: `damageStat = 0.4 × D` (0~40)
- 기본 타격량: `damage = 0.1 × damageStat = 0.04 × D` (0~4)
- 체력 내부 수치: `hpStat = 4 × H` (0~400)
- 최대 체력: `maxHp = max(1, hpStat)`
- 공 반지름: `r = max(22, min(34, 22 + 0.03 × hpStat))`
- 빙결 중 이동속도: `baseSpeed × 0.8` (20% 감소)

예를 들어 `S=40, D=40, H=20`이면 `speedStat=80`, `baseSpeed=4.24`, `damageStat=16`, `damage=1.6`, `hpStat=80`, `maxHp=80`, `r=24.4`입니다.

### 라운드 시간과 강화

- 라운드 제한: 180초
- 먼저 3라운드 승리, 최대 5라운드
- `skillScale = 1 + min(1, elapsed / 180) × 0.8`
- 시작 1.0배, 90초 1.4배, 180초 1.8배
- 설치형 오브젝트 수명은 185초

### 능력별 수치

- 화염 지대: 거리 165 미만에서 0.30초마다 `damage × 0.62 × skillScale`
- 중력장: 거리 265 미만에서 끌어당김 계수 `1.4 + 0.9 × skillScale`; 0.48초마다 `damage × 0.72 × skillScale`
- 거미줄: 벽 고정점과 공 사이 선을 유지; 상대가 선에 닿으면 1 피해; 생성 쿨다운 0.75초, 소유자별 피해 쿨다운 0.25초
- 지뢰: 벽 접촉 시 설치; 설치 쿨다운 1.8초, 작동 대기 0.35초, 수명 185초, 상대 반지름 + 16 거리에서 `damage × 1.45`
- 전류망: 노드 설치 쿨다운 1.7초, 같은 소유자의 노드를 설치 순서로 2초마다 연결, 링크 수명 0.7초, 노드 수명 185초, 링크 접촉 피해 `max(1, damage × 0.35)`; 링크 하나당 1회 피해
- 빙결: 충돌 시 1.2초 동안 속도 20% 감소, 추가 피해 `damage × 0.45 × skillScale`
- 화상: 충돌 시 2.7초 부여, 0.35초마다 `화상을 건 공의 damage × 0.55 × skillScale`
- 약화: 충돌 시 1.6초 부여; 약화 상태 공격자의 피해 20% 감소, 부여 순간 추가 피해 `damage × 0.5 × skillScale`
- 산산조각: 충돌 시 추가 피해 `damage × 1.25 × skillScale`, 재사용 대기시간 0.95초
- 연속 충돌: 충돌할 때마다 스택 +1, 최대 5, 3.2초 유지; 충돌 배율 `1 + stacks × 0.15 × skillScale`
- 일반 충돌 피해 처리 기준: `lastHit` 이후 420ms 초과

### 온라인으로 공유하는 변수

- 양쪽의 플레이어 이름/색상, 스킬 ID 2개, 스탯 퍼센트 3개, 계산된 기본 능력치, 발사 방향
- 공: `x`, `y`, `vx`, `vy`, `r`, `hp`, `maxHp`, `damage`, 소유 플레이어, `cool`, `slow`, `weak`, `burn`, `burnTick`, `burnOwner`, `lastHit`, `baseSpeed`, `wallTouch`, `wallAnchor`, `webHitCooldown`, `fireTick`, `gravityTick`, `comboStacks`, `comboTimer`
- 경기: `time`, `elapsed`, `over`, `winner`, `round`, 양측 점수
- 설치물: 지뢰, 거미줄, 전류 노드, 전기 링크, 각 설치물의 좌표/소유자/수명/작동 대기/연결/피해 여부
- 화면 효과: 효과 배열과 타이머
- 전체 전투 상태는 PLAYER 1이 50ms마다 전달합니다.

자세한 세부 파일은 `GAME-VARIABLES-KO.md`와 `STEP-BY-STEP-KO.md`에도 나뉘어 있습니다.
