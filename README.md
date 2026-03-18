# Steam Idle Bot — Web UI
### by brkN

Tarayıcıdan kontrol edilen Steam saat kasma botu.
Oyun ekle/çıkar, durumunu değiştir, Steam Guard desteği.

---

## Gereksinimler

1. **Node.js** (v16 veya üzeri)
   - İndir: https://nodejs.org
   - Kurulumda "Add to PATH" seçeneğini işaretle
   - Kontrol etmek için terminalde: `node --version`

2. **İnternet bağlantısı** (Steam sunucularına bağlanmak için)

3. **Steam hesabı** (kullanıcı adı + şifre)
   - Steam Guard aktifse kod sorulacak (e-posta veya mobil 2FA)

Bu kadar. Başka bir şey gerekmiyor.

---

## Kurulum (Tek Seferlik)

Klasörü bir yere çıkar, sonra terminalde şu komutu çalıştır:

```
npm install
```

Bu komut `node_modules` klasörünü oluşturur ve gerekli kütüphaneleri indirir.
`baslat.bat` kullanırsan bu adım otomatik yapılır.

---

## Çalıştırma

### Yöntem 1 — baslat.bat (Windows, en kolay)

`baslat.bat` dosyasına çift tıkla. Tarayıcıda şu adresi aç:

```
http://localhost:3000
```

### Yöntem 2 — Terminal / Komut Satırı

```
cd klasor-yolu
node server.js
```

Sonra tarayıcıda `http://localhost:3000` adresine git.

### Yöntem 3 — Farklı Port

```
set PORT=8080
node server.js
```

veya Linux/Mac:

```
PORT=8080 node server.js
```

---

## Kullanım

1. Tarayıcıda `http://localhost:3000` aç
2. Steam kullanıcı adı ve şifrenle giriş yap
3. Steam Guard kodu sorulursa popup'a gir
4. Oyun eklemek için:
   - App ID yaz (örn: `730`)
   - Veya Steam Store linkini yapıştır (örn: `https://store.steampowered.com/app/730/Counter-Strike_2/`)
5. Script açık kaldığı sürece saatler artmaya devam eder

---

## Popüler Oyun App ID'leri

| Oyun                  | App ID |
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

App ID bulmak için: https://store.steampowered.com — oyun sayfasının URL'sindeki sayı App ID'dir.

---

## Önemli Notlar

- Script çalışırken Steam masaüstü istemcisini KAPAT. Aynı anda iki yerden giriş yapılamaz.
- Aynı anda en fazla ~32 oyun idle'a alınabilir.
- Bilgisayar açık ve script çalışır durumda olmalı. Kapatırsan saat kasmayı durdurur.
- `autoRelogin: true` aktif — bağlantı koparsa otomatik tekrar bağlanır.
- Şifreler hiçbir yere kaydedilmez, sadece RAM'de tutulur.

---

## Komutlar Özeti

| Komut                          | Ne Yapar                              |
|--------------------------------|---------------------------------------|
| `npm install`                  | Kütüphaneleri indirir (ilk sefer)     |
| `node server.js`               | Sunucuyu başlatır                     |
| `Ctrl+C`                       | Sunucuyu kapatır, Steam'den çıkış yapar |
| `baslat.bat`                   | Otomatik kurulum + başlatma (Windows) |

---

## Sorun Giderme

**"node tanınmıyor" hatası:**
→ Node.js kurulu değil veya PATH'e eklenmemiş. nodejs.org'dan tekrar kur.

**"npm install" hata veriyor:**
→ İnternet bağlantını kontrol et. Proxy/VPN kapatmayı dene.

**"Şifre hatalı" hatası:**
→ Şifreni kontrol et. Özel karakter varsa tırnak içinde dene.

**Steam Guard kodu gelmiyor:**
→ Spam klasörünü kontrol et. Mobil 2FA varsa authenticator uygulamasını aç.

**"RateLimitExceeded" hatası:**
→ Çok fazla giriş denemesi yaptın. 30 dakika bekle.

**Port 3000 meşgul:**
→ `set PORT=8080` yapıp tekrar başlat, veya 3000 portunu kullanan programı kapat.
