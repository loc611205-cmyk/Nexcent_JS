This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# Nexcent_JS

## Run Nexcent with the Laravel API

Start the backend from `C:\xampp\htdocs\BaiTapDataBaseLaravel` in PowerShell:

```powershell
Set-Location C:\xampp\htdocs\BaiTapDataBaseLaravel
composer install
Copy-Item .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

In a second terminal, start the frontend from `C:\xampp\htdocs\Nexcent_JS`:

```powershell
Set-Location C:\xampp\htdocs\Nexcent_JS
npm install
npm run dev
```

Set `API_URL=http://127.0.0.1:8000` in `.env.local`; use `.env.example` as the template. Never commit credentials or tokens.

The `/login` page submits credentials through a Next.js Server Action, which calls Laravel's `POST /api/login` and `GET /api/me` endpoints. The access token is stored in an HttpOnly cookie and is not exposed to browser JavaScript. Create a local account with the existing registration endpoint before trying login; replace the placeholders with credentials you choose:

```powershell
curl.exe -X POST http://127.0.0.1:8000/api/register -H "Accept: application/json" -H "Content-Type: application/json" -d '{"name":"Local Demo","email":"YOUR_EMAIL","password":"YOUR_PASSWORD","password_confirmation":"YOUR_PASSWORD"}'
```

Test the subjects endpoint and login:

```powershell
curl.exe http://127.0.0.1:8000/api/subject
curl.exe -X POST http://127.0.0.1:8000/api/login -H "Accept: application/json" -H "Content-Type: application/json" -d '{"email":"YOUR_EMAIL","password":"YOUR_PASSWORD"}'
```
