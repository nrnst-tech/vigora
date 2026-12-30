# Vigora Landing Page

Exact visual replication of `https://innosecanalytics.com/vigora` with:
- **CodeCIT** header branding (replacing InnoSec logo)
- **7-role Login dropdown** (`Clinician`, `Nurse`, `Front-desk`, `Biller`, `HME Intake`, `Driver`, `Admin`) wired to a secure server-side PHP OAuth2/PKCE endpoint targeting `http://45.77.139.216/`
- **Enquiry / CTA form** with client + server validation, honeypot, rate limiting, CSRF protection, and session-backed SVG CAPTCHA
- **3-logo footer**: CodeCIT, NRNST Tech Private Limited, and CH'S Service Provider, Inc.

## Running in XAMPP

1. Place this folder at `C:\xampp\htdocs\vigora`.
2. Open the **XAMPP Control Panel** and start **Apache** (MySQL is not required).
3. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item c:\xampp\htdocs\vigora\.env.example c:\xampp\htdocs\vigora\.env
   ```
4. Fill in the server-side role credentials (`MEDPLUS_*_EMAIL` and `MEDPLUS_*_PASSWORD`) inside `.env`.
   - Never put credentials in HTML, CSS, JavaScript, URLs, or `localStorage`.
5. (Optional) Set `ENQUIRY_NOTIFY_EMAIL` in `.env` if you want email notifications in addition to local JSONL persistence in `storage/enquiries.jsonl`.
6. Open `http://localhost/vigora/` in your browser.

## Project Structure

```text
vigora/
├── index.html
├── .htaccess
├── .env.example
├── .gitignore
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── codecit-logo.png
│       ├── nrnst-logo.png
│       ├── client-logo.png
│       └── vigora-hero.jpg
├── backend/
│   ├── config/
│   │   ├── env.php
│   │   ├── config.php
│   │   └── roles.php
│   ├── authentication/
│   │   ├── csrf.php
│   │   ├── login.php
│   │   ├── logout.php
│   │   └── session.php
│   └── enquiry/
│       ├── captcha.php
│       └── submit.php
├── storage/
│   └── .htaccess
└── docs/
    └── dashboard-branding-guide.md
```

## Remote Dashboard (`http://45.77.139.216/`)

See [docs/dashboard-branding-guide.md](docs/dashboard-branding-guide.md) for the exact remote files/components that need to be updated when source/deployment access is available, and for the cross-origin OAuth2/PKCE SSO handoff requirement.

## Security Notes

- `.htaccess` blocks direct HTTP access to `.env`, `.jsonl`, `.log`, `.sqlite`, and `.md` files, and disables directory listing.
- `storage/.htaccess` blocks all direct web access to enquiry submissions.
- All frontend dynamic strings are HTML-escaped before DOM injection.
- `backend/authentication/login.php` never simulates a successful login: missing `.env` credentials return HTTP `503`, and failed remote authentication returns HTTP `401` / `502`.
