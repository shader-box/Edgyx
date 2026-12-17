Run on Debian or Ubuntu with Node.js 22.13+ and Caddy installed.

Create DNS A records for edgyx.net, www.edgyx.net and api.edgyx.net pointing to the VPS. Only add AAAA records if IPv6 works. Allow inbound TCP ports 80 and 443. Keep 4181 private.

Clone this repository into /opt/edgyx. Create a system account named edgyx and a directory /var/lib/edgyx owned by that account.

Install dependencies with npm ci --prefix backend.

Create /etc/edgyx.env with mode 600, owned by root. Set CUSTOM_BACKEND_DATA_DIR=/var/lib/edgyx and CUSTOM_BACKEND_PORT=4181. Add the four Discord variables documented in backend/DISCORD.md, plus your AI provider configuration.

Copy deploy/edgyx.service to /etc/systemd/system/edgyx.service. Run systemctl daemon-reload and systemctl enable --now edgyx.

Copy deploy/Caddyfile to /etc/caddy/Caddyfile, merging it with any existing sites. Validate with caddy validate --config /etc/caddy/Caddyfile and reload with systemctl reload caddy.

Check https://api.edgyx.net/health and https://edgyx.net. Install the production userscript from https://edgyx.net/nexus.user.js.

Public administrator routes are blocked by Caddy. The Discord bot uses localhost to administer licenses. Access the web admin through an SSH tunnel if needed.

Back up /var/lib/edgyx securely. Existing local licenses will not transfer unless you migrate the database while the backend is stopped.

Future production builds use EDGYX_API_URL=https://api.edgyx.net node tools/build-userscript.mjs. Copy dist/nexus-readable.user.js to website/nexus.user.js afterward. Default builds continue using localhost.

VPS deployment and HTTPS have not been tested here. Dependency vulnerabilities noted in the previous audit still require review before release.
