# Public Assets

Taruh file logo KrowTech kamu di folder ini:
- `public/logo.png` (atau `public/logo.svg` / `public/logo.webp`)

Setelah file ditaruh di sini, buka `src/components/BrandMark.tsx` lalu ubah:

```ts
export const DEFAULT_CUSTOM_LOGO_URL = '/logo.png';
```

Dan di `index.html`, ubah `<link rel="icon" ... />` menjadi:

```html
<link rel="icon" type="image/png" href="/logo.png" />
```

*(Catatan: Jika di-deploy ke subpath GitHub Pages seperti `/KrowTech/`, gunakan `import.meta.env.BASE_URL + 'logo.png'` di `BrandMark.tsx` dan `href="./logo.png"` di `index.html`.)*
