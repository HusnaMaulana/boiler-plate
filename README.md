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

---

## buat file env.

cp .env.example .env.local

---

▶️ Menjalankan

```bash
Dev:
pnpm dev

---

Build & Start (production):
```bash
pnpm build
pnpm start
```
