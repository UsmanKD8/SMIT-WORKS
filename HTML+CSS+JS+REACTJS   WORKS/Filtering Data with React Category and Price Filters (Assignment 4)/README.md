# ShopFilter

A responsive React product browser built with Vite. Products are loaded from Fake Store API and can be filtered by category, maximum price, title search, and sort order.

## Features

- Category and maximum-price filters
- Product title search
- Sort by price or rating
- Add-to-cart counter
- Loading, empty, and API error states
- Responsive layout for desktop and mobile
- Firebase email/password authentication (when configured)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Firebase authentication

Authentication is optional for browsing and cart features. To enable sign-in:

1. Create a Firebase web app and enable Email/Password under Authentication.
2. Copy `.env.example` to `.env`.
3. Replace each placeholder with the Firebase web app configuration values.
4. Restart the Vite server after changing `.env`.

Do not commit `.env`; it is ignored by Git.

## GitHub upload

The repository is ready to upload with `node_modules`, `dist`, and local environment files excluded. From the project folder:

```bash
git init
git add .
git commit -m "Build product filtering dashboard"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Data source

Product data comes from [Fake Store API](https://fakestoreapi.com/).
