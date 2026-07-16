# Steam Idle Bot — Web UI
### by brkN

A browser-controlled Steam idle bot.
Add or remove games, change their status, and use Steam Guard support when required.

---

## Requirements

1. **Node.js** (v16 or newer)
   - Download: https://nodejs.org
   - During installation, enable the "Add to PATH" option
   - To verify the installation, run this in a terminal: `node --version`

2. **Internet connection** (required to connect to Steam servers)

3. **Steam account** (username + password)
   - If Steam Guard is enabled, you will be asked for a code (email or mobile 2FA)

That's it. Nothing else is required.

---

## Installation (One Time Only)

Extract the folder somewhere, then run this command in a terminal:

```
npm install
```

This command creates the `node_modules` folder and downloads the required libraries.
If you use `baslat.bat`, this step is handled automatically.

---

## Running

### Method 1 — baslat.bat (Windows, easiest)

Double-click the `baslat.bat` file. Open this address in your browser:

```
http://localhost:3000
```

### Method 2 — Terminal / Command Line

```
cd folder-path
node server.js
```

Then go to `http://localhost:3000` in your browser.

### Method 3 — Custom Port

```
set PORT=8080
node server.js
```

Or on Linux/Mac:

```
PORT=8080 node server.js
```

---

## Usage

1. Open `http://localhost:3000` in your browser
2. Log in with your Steam username and password
3. If a Steam Guard code is requested, enter it in the popup
4. To add a game:
   - Enter an App ID (for example: `730`)
   - Or paste a Steam Store link (for example: `https://store.steampowered.com/app/730/Counter-Strike_2/`)
5. Playtime will continue to increase as long as the script remains running

---

## Popular Game App IDs

| Game                  | App ID |
|-----------------------|--------|
| Counter-Strike 2      | 730    |
| Rust                  | 252490 |
| Team Fortress 2       | 440    |
| Dota 2                | 570    |
| PUBG                  | 578080 |
| GTA V                 | 271590 |
| Garry's Mod           | 4000   |
| Left 4 Dead 2         | 550    |
| Terraria              | 105600 |
| Stardew Valley        | 413150 |
| ARK Survival Evolved  | 346110 |
| Warframe              | 230410 |
| Destiny 2             | 1085660|
| Apex Legends          | 1172470|
| Dead by Daylight      | 381210 |

To find an App ID, open https://store.steampowered.com — the number in the game's page URL is the App ID.

---

## Important Notes

- Close the Steam desktop client while the script is running. You cannot stay logged in from two places at the same time.
- A maximum of about 32 games can be idled at the same time.
- Your computer must stay on and the script must keep running. If you close it, idling stops.
- `autoRelogin: true` is enabled — if the connection drops, the bot reconnects automatically.
- Passwords are never saved anywhere; they are only kept in RAM.

---

## Command Summary

| Command                        | What It Does                         |
|--------------------------------|--------------------------------------|
| `npm install`                  | Downloads libraries (first run only) |
| `node server.js`               | Starts the server                    |
| `Ctrl+C`                       | Stops the server and logs out of Steam |
| `baslat.bat`                   | Automatic installation + startup (Windows) |

---

## Troubleshooting

**"node is not recognized" error:**
→ Node.js is not installed or was not added to PATH. Install it again from nodejs.org.

**`npm install` fails:**
→ Check your internet connection. Try disabling your proxy/VPN.

**"Wrong password" error:**
→ Check your password. If it contains special characters, try wrapping it in quotes.

**Steam Guard code does not arrive:**
→ Check your spam folder. If you use mobile 2FA, open the authenticator app.

**"RateLimitExceeded" error:**
→ You made too many login attempts. Wait 30 minutes.

**Port 3000 is busy:**
→ Run `set PORT=8080` and start again, or close the program using port 3000.
