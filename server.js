/**
 * Steam Idle Bot — Web UI Server
 * Express + steam-user
 *
 * Kullanım:
 *   node server.js
 *   Tarayıcıda: http://localhost:3000
 */

const express = require("express");
const SteamUser = require("steam-user");
const path = require("path");
const readline = require("readline");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ── State ──────────────────────────────────────────────────────────
let client = null;
let state = {
  status: "offline",        // offline | logging_in | online | error | guard_required
  steamId: null,
  username: null,
  persona: "Online",
  games: [],                // [{ appId: 730, name: "CS2" }, ...]
  error: null,
  guardType: null,           // "email" | "2fa" | null
};

// Varsayılan oyun listesi
let savedGames = [
  { appId: 730, name: "Counter-Strike 2" },
  { appId: 252490, name: "Rust" },
];

// ── API Routes ─────────────────────────────────────────────────────

// Durum bilgisi
app.get("/api/status", (req, res) => {
  res.json(state);
});

// Kayıtlı oyun listesi
app.get("/api/games", (req, res) => {
  res.json(savedGames);
});

// Oyun ekle
app.post("/api/games", (req, res) => {
  const { appId, name } = req.body;
  if (!appId) return res.status(400).json({ error: "appId gerekli" });

  const id = parseInt(appId, 10);
  if (isNaN(id)) return res.status(400).json({ error: "appId sayı olmalı" });

  if (savedGames.find((g) => g.appId === id)) {
    return res.status(409).json({ error: "Bu oyun zaten listede" });
  }

  savedGames.push({ appId: id, name: name || `App ${id}` });

  // Eğer online isek oyun listesini güncelle
  if (state.status === "online" && client) {
    const ids = savedGames.map((g) => g.appId);
    client.gamesPlayed(ids);
    state.games = [...savedGames];
  }

  res.json({ success: true, games: savedGames });
});

// Oyun sil
app.delete("/api/games/:appId", (req, res) => {
  const id = parseInt(req.params.appId, 10);
  savedGames = savedGames.filter((g) => g.appId !== id);

  if (state.status === "online" && client) {
    const ids = savedGames.map((g) => g.appId);
    client.gamesPlayed(ids);
    state.games = [...savedGames];
  }

  res.json({ success: true, games: savedGames });
});

// Giriş yap
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Kullanıcı adı ve şifre gerekli" });
  }

  // Zaten bağlıysa önce çık
  if (client) {
    try { client.logOff(); } catch (e) {}
    client = null;
  }

  client = new SteamUser({ autoRelogin: true });

  state = {
    ...state,
    status: "logging_in",
    error: null,
    username: username,
    steamId: null,
    guardType: null,
  };

  // Steam Guard
  client.on("steamGuard", (domain, callback) => {
    state.status = "guard_required";
    state.guardType = domain ? "email" : "2fa";
    state.guardDomain = domain || null;

    // Guard kodunu bekle
    state._guardCallback = callback;
  });

  // Başarılı giriş
  client.on("loggedOn", () => {
    state.status = "online";
    state.steamId = client.steamID?.toString();
    state.error = null;
    state.games = [...savedGames];

    client.setPersona(SteamUser.EPersonaState.Online);
    const ids = savedGames.map((g) => g.appId);
    client.gamesPlayed(ids);

    console.log(`[STEAM] Giriş başarılı — ${state.steamId}`);
    console.log(`[STEAM] Idle oyunlar: ${ids.join(", ")}`);
  });

  // Hata
  client.on("error", (err) => {
    console.error("[STEAM] Hata:", err.message);
    state.status = "error";
    state.games = [];

    switch (err.eresult) {
      case SteamUser.EResult.InvalidPassword:
        state.error = "Şifre hatalı!";
        break;
      case SteamUser.EResult.AccountLogonDenied:
        state.error = "Steam Guard doğrulaması reddedildi.";
        break;
      case SteamUser.EResult.RateLimitExceeded:
        state.error = "Çok fazla deneme — lütfen biraz bekleyin.";
        break;
      default:
        state.error = `Steam hatası: ${err.message} (EResult: ${err.eresult})`;
    }
  });

  // Bağlantı kopma
  client.on("disconnected", (eresult, msg) => {
    console.warn(`[STEAM] Bağlantı kesildi (${eresult}): ${msg ?? "?"}`);
    if (state.status !== "error") {
      state.status = "offline";
      state.games = [];
    }
  });

  // Giriş
  client.logOn({ accountName: username, password });
  res.json({ success: true, status: "logging_in" });
});

// Steam Guard kodu gönder
app.post("/api/guard", (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: "Kod gerekli" });

  if (state._guardCallback) {
    state._guardCallback(code.trim());
    state._guardCallback = null;
    state.status = "logging_in";
    res.json({ success: true });
  } else {
    res.status(400).json({ error: "Guard callback bulunamadı" });
  }
});

// Çıkış yap
app.post("/api/logout", (req, res) => {
  if (client) {
    client.logOff();
    client = null;
  }
  state = {
    status: "offline",
    steamId: null,
    username: null,
    persona: "Online",
    games: [],
    error: null,
    guardType: null,
  };
  res.json({ success: true });
});

// Persona değiştir
app.post("/api/persona", (req, res) => {
  const { persona } = req.body;
  const map = {
    Online: SteamUser.EPersonaState.Online,
    Away: SteamUser.EPersonaState.Away,
    Busy: SteamUser.EPersonaState.Busy,
    Invisible: SteamUser.EPersonaState.Invisible,
  };

  if (!map[persona]) return res.status(400).json({ error: "Geçersiz persona" });

  if (client && state.status === "online") {
    client.setPersona(map[persona]);
    state.persona = persona;
  }

  res.json({ success: true, persona });
});

// ── Sunucu başlat ──────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  ╔══════════════════════════════════════╗`);
  console.log(`  ║   Steam Idle Bot — Web UI            ║`);
  console.log(`  ║   http://localhost:${PORT}              ║`);
  console.log(`  ╚══════════════════════════════════════╝\n`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\nKapatılıyor...");
  if (client) client.logOff();
  process.exit(0);
});
