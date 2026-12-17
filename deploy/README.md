# Windows VPS deployment

The default deployment targets Windows Server. The included systemd file is only for Linux.

Install Git, Node.js 22.13 or newer, Caddy, and the WinSW v2 service wrapper.
Download Caddy from https://caddyserver.com/download and WinSW v2 from https://github.com/winsw/winsw/releases.
Use the official Caddy Windows service guidance at https://caddyserver.com/docs/running#windows-service.

Clone the repository to C:\Edgyx. Place caddy.exe in C:\Caddy.
Run npm ci --prefix C:\Edgyx\backend.

Create C:\EdgyxData and C:\EdgyxSecrets. Restrict those directories to Administrators and SYSTEM using the Windows Security permissions dialog. Store secrets outside the public website directory.

Create C:\EdgyxSecrets\backend.env containing
CUSTOM_BACKEND_DATA_DIR=C:/EdgyxData
CUSTOM_BACKEND_PORT=4181

Add the four Discord environment variables documented in backend/DISCORD.md and your AI configuration.
Never commit this file. Existing local licenses require a database migration while both backends are stopped.

Copy the WinSW v2 executable twice into C:\Edgyx\deploy, named edgyx-service.exe and caddy-service.exe. Their XML configuration files are included alongside them. Confirm the Node executable path in edgyx-service.xml matches your installation.

In Administrator PowerShell run

    C:\Caddy\caddy.exe validate --config C:\Edgyx\deploy\Caddyfile --adapter caddyfile
    C:\Edgyx\deploy\edgyx-service.exe install
    C:\Edgyx\deploy\edgyx-service.exe start
    C:\Edgyx\deploy\caddy-service.exe install
    C:\Edgyx\deploy\caddy-service.exe start

These install automatic Windows services. WinSW records logs and restarts failed processes.
If services already exist, use their existing configuration instead of installing duplicates.

Create DNS A records for edgyx.net, www.edgyx.net and api.edgyx.net pointing to your VPS. Only create AAAA records if IPv6 is configured. Allow TCP 80 and 443 in Windows Firewall and your VPS provider firewall. Keep port 4181 private. Ensure IIS or another web server is not already using ports 80 or 443.

edgyx.net serves C:\Edgyx\website. api.edgyx.net proxies to localhost:4181.
Public administrator routes are blocked. The Discord bot calls the backend locally.
Caddy manages HTTPS certificates once DNS and inbound connectivity work.

Check https://api.edgyx.net/health and https://edgyx.net.
Install https://edgyx.net/nexus.user.js.

To reload Caddy after configuration changes

    C:\Caddy\caddy.exe reload --config C:\Edgyx\deploy\Caddyfile --adapter caddyfile

To rebuild the production userscript in PowerShell

    Set-Location C:\Edgyx
    $env:EDGYX_API_URL='https://api.edgyx.net'
    node tools/build-userscript.mjs
    Copy-Item dist/nexus-readable.user.js website/nexus.user.js

Back up C:\EdgyxData and protect Caddy's service-account certificate storage.
The service defaults to LocalSystem. Consider a dedicated service identity with access restricted to its required folders.

Windows service installation and public HTTPS remain untested on your VPS.
The previously reported dependency vulnerabilities still need review.
