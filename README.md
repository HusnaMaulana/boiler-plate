# Next.js Boilerplate — App Router + Mantine + Turbopack

Boilerplate **Next.js 15** siap pakai untuk aplikasi Frontend modern:

- **App Router** + **RSC (Server Components)**
- **Mantine v8** (UI) + CSS Modules
- **Turbopack** (build/dev cepat)
- **Auth mock** berbasis **JWT cookie (httpOnly)**, mudah diganti ke BE beneran
- **Proteksi route** via `middleware.ts`
- **Dashboard layout** dengan **Navbar** dan **Header** siap styling

> Dibuat dengan `pnpm`, struktur `src/`, alias import `@/*`.

---

## 🚀 Fitur Utama

- **Auth (Mock)**
  - `/auth/login` (RSC) mengirim form ke `/api/auth/login`
  - `/auth/logout` (GET/POST) hapus cookie dan redirect ke login
  - `/api/auth/me` untuk cek payload token
  - **Middleware** memproteksi `/dashboard/*`, redirect `/` sesuai status login
- **UI**
  - Komponen **AuthForm** (Client) dengan background image
  - **Navbar** vertikal + **Header** (search & avatar)
- **Siap integrasi BE**
  - Cukup ganti implementasi di `authService.ts` atau route `/api/auth/login`
  - Flow halaman tidak perlu diubah

---

## 🧩 Tech Stack

- **Next.js 15.x** (App Router, RSC)
- **TypeScript**
- **Mantine v8** (+ `@tabler/icons-react`, `@mantinex/mantine-logo`)
- **pnpm**
- (Opsional) **Tailwind CSS** bila dipilih saat init project

---

## 📦 Instalasi

```bash
pnpm install
```

---

## buat file env.

```bash
cp .env.example .env.local
```

---

## ▶️ Menjalankan

```bash
Dev:
pnpm dev
```

---

## Build & Start (production):

```bash
pnpm build
pnpm start
```

---

## Struktur Direktori

```bash
src/
  app/
    api/
      auth/
        login/route.ts     # verifikasi mock -> set JWT cookie -> redirect
        me/route.ts        # kembalikan payload JWT (cek login)
    auth/
      page.tsx             # redirect ke /auth/login
      login/page.tsx       # RSC, form -> /api/auth/login
      logout/route.ts      # hapus cookie, redirect ke login (GET/POST)
    dashboard/
      layout.tsx           # Navbar + Header + kanvas konten
      page.tsx             # halaman dashboard awal
    layout.tsx             # Root layout (Mantine Provider, ColorSchemeScript)
    globals.css
  components/
    AuthForms/
      AuthForms.tsx
      AuthForms.module.css
    Header/
      TopHeader.tsx
      TopHeader.module.css
    Navbar/
      Navbar.tsx
      Navbar.module.css
  lib/
    jwt.ts                 # sign/verify JWT (jose)
    authService.ts         # switch MOCK/REAL tergantung USE_MOCK_AUTH
    mock/
      user.ts              # kredensial demo: admin@demo.com / secret123
middleware.ts              # proteksi route & redirect
```

---

## 🔐 Alur Singkat

**1. Login**: /auth/login kirim form ke /api/auth/login

**2. Route** login:

- Validasi (mock via authService)
- Tanda tangani JWT (signAuthToken) → cookies().set("auth_token", ...)
- Redirect ke /dashboard atau next param

**3. Middleware**:

- Tanpa token valid → blokir /dashboard\*, redirect ke /auth/login
- Dengan token → blokir /auth/\* (kecuali /auth/logout)
- Logout: /auth/logout hapus cookie → redirect ke /auth/login

---

## 🧪 Kredensial Demo

```bash
Email:    admin@demo.com
Password: secret123
```
