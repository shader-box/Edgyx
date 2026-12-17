# Discord license bot

Requires Node.js 22.13 or newer. Install dependencies with npm ci --prefix backend.
Set the following environment variables through your VPS service manager.

DISCORD_BOT_TOKEN
DISCORD_GUILD_ID
DISCORD_ADMIN_ROLE_ID
DISCORD_LOG_CHANNEL_ID

Start with node backend/server.mjs. The bot starts alongside the HTTP backend.
Invite it to your server with bot and applications.commands scopes. Grant View Channel
and Send Messages in the private audit channel. Never grant the bot Administrator.
Commands initially require Administrator in Discord. Server administrators can grant
command access to the license role in Integrations. The bot additionally checks that role
on every command. Keep the audit channel restricted to staff.

Commands
/key-create type days creates a key and returns it privately.
/key-lookup query searches linked account IDs, license UUIDs and final four key characters.
/key-revoke id confirm revokes the license and invalidates its sessions.

Creation and revocation logs include the Discord actor, license ID and linked account.
Raw keys are shown only in the private creation reply. They are never logged.
Audit records are appended to backend/data/discord-audit.jsonl before Discord delivery.
Failed channel delivery is reported in server logs. Check the local audit file when delivery fails.
Back up backend/data securely. It contains the database, credentials and audit history.
Use systemd or another process supervisor for restarts. Keep the backend bound to localhost
and configure HTTPS through your VPS reverse proxy before public access.
Bot credentials and server IDs are required for live testing. Public release also needs
a separate review of the existing authentication, AI service and deployment configuration.
