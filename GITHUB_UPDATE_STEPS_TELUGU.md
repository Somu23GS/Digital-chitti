# GitHub lo ee HTML update cheyadam ela? (Telugu steps)

## Option A — Mee repo lo already index.html unte (file replace)
1. github.com lo mee repo open cheyandi.
2. `index.html` file paina click cheyandi.
3. Pencil icon (Edit) click cheyandi.
4. Old code motham select chesi delete cheyandi (Ctrl+A, Delete).
5. Ikkada unna kotha `index.html` file open chesi motham copy cheyandi.
6. GitHub editor lo paste cheyandi.
7. Kinda **Commit changes** button click cheyandi. Done — file update ayyindi.

## Option B — Kotha repo create chesi upload cheyali ante
1. github.com lo **+** icon → **New repository**.
2. Repository name: `digital-chitti` (mee ishtam), Public select cheyandi → **Create repository**.
3. **uploading an existing file** link click cheyandi.
4. Ikkada unna `index.html` file drag & drop cheyandi → **Commit changes**.
Done — mee code GitHub lo undi.

## Option C — Website link ga open avvalante (GitHub Pages)
1. Repo page lo **Settings** → left side **Pages**.
2. Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)` → **Save**.
3. Konchem wait cheste link vasthundi: `https://<mee-username>.github.io/<repo-name>/`
4. Aa link ni members ki pampachhu. (App Connection URL ga aa link veyyandi.)

Note: Ee `index.html` lo WEB_APP_URL placeholder undi. GitHub Pages nunchi open cheste backend ki connect avvalante
Settings → App Connection (password 5616) lo mee Apps Script `/exec` URL ivvandi, leka file lo `WEB_APP_URL` line lo paste cheyandi.

## Logo change (next time)
`index.html` lo "CUSTOM LOGO CHANGE - IKKADE" comment daggara `OWNER_LOGO_URL = ''` line lo mee kotha logo link paste cheyyandi. Anthe chaalu — anni chota auto ga marchipothundi.

## V13 update lo extra files (direct install kosam)
Repo root lo kindha unna **anni files** upload cheyyandi (okate index.html kaadhu):
- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `icon-192.png`
- `icon-512.png`
- `icon-maskable-512.png`

App lo Install sheet ippudu simple: logo + Install now button matrame. Click cheste browser direct install dialog open avuthundi (steps/questions levu).
