# BALL ARENA ONLINE — FULL SETUP (NO EXTRA LIBRARIES)

## Includes
- `public/index.html`: latest BALL ARENA build with online multiplayer flow
- `server.js`: HTTP + WebSocket server using Node.js built-in modules only
- `package.json`: start command (no npm package dependencies)
- `render.yaml`: Render Blueprint settings for a free web service
- `START-LOCAL.bat`: double-click local Windows startup
- `STEP-BY-STEP-KO.md`: complete click-by-click local and Render deployment guide
- `GAME-VARIABLES-KO.md`: stat formulas, skill formulas and synchronized state list

## Synchronized game variables
Round and score; both players' skill IDs; all three stat percentages and calculated player attributes; launch direction; ball position and velocity; radius; current/max HP; damage; cooldown map; slow/weak/burn durations and burn tick/owner; last collision time; base speed; wall-touch flag and anchor; web hit cooldown; fire and gravity timers; combo stacks/timer; game timer and elapsed time; winner/over state; mines with position/owner/lifetime/arming timer; webs with wall anchors/owner; static nodes with position/owner/lifetime/serial; electric links with endpoints/owner/lifetime/hit flag; electric pulse timer and node serial; visual effect states. The authoritative host's complete game object is relayed every 50ms (about 20 updates/second). Both connected browsers also send a small heartbeat every 30 seconds so an idle room does not look completely inactive to the free host.

## Architecture
The first player to join is PLAYER 1 and is the host. The host runs the existing game physics. PLAYER 2 does not run its own physics; it draws the complete state received from PLAYER 1 through the server. This avoids two independent simulations drifting apart. The server only relays authoritative battle start/state/result messages from PLAYER 1. This is a casual-play architecture, not a dedicated anti-cheat server; host computer/network performance affects the match.

## Windows local test
1. Install Node.js LTS from https://nodejs.org/ (Node 20 or newer).
2. Extract this ZIP.
3. Double-click `START-LOCAL.bat`.
4. Open `http://localhost:3000`.
5. Choose ONLINE 1 VS 1. Leave the server-address field blank. Click Create Room.
6. Open `http://localhost:3000` in a second browser/device, enter the five-character room code, and click Join Room.
7. Each player chooses two skills, allocates stats (sum 100%), and confirms an aim direction. The host starts the match when both are ready.

For a second computer on the same Wi-Fi, open `http://HOST-PC-LAN-IP:3000` from that computer. Find the host PC's IPv4 address with `ipconfig`; allow Node.js through Windows Firewall on Private networks only if Windows asks. For different locations, deploy online as below.

## Render deployment (free plan)
1. Create a GitHub repository named `ball-arena-online`.
2. Upload all files from this folder to the repository root. Preserve `public/index.html` inside the `public` folder.
3. Open Render and choose `New +` → `Blueprint`.
4. Connect the GitHub repository containing `render.yaml`.
5. Review the detected service `ball-arena-online`; its region is Singapore and its plan is `free`. Keep those values, then apply/deploy.
6. After successful deployment, open the `https://...onrender.com` address. Leave the game's server-address field blank; it auto-connects to `wss://` on the same site.
7. Send the website URL and room code to your friend.

No environment variables need to be added manually. `PORT` is supplied by Render; locally it defaults to 3000.

## Free-plan note
Render free web services sleep after 15 minutes without incoming HTTP requests or WebSocket messages, and may take about a minute to wake. Free instances have monthly included usage limits. Review the current Render free-plan page before deployment.

## Limitations
- PLAYER 1 must remain connected and is responsible for physics. If PLAYER 1 disconnects, the game stops for both.
- No reconnection/resume, matchmaking, account system, persistent data or dedicated anti-cheat validation.
- 20 state updates per second. On slower networks visual movement may appear less smooth.
- Test with two separate browsers/devices after deployment; behavior across real networks can vary.
