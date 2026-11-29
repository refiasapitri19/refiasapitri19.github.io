# Portofolio Refia Sapitri

Portofolio Teknik Kimia berbasis Next.js. Halaman bahasa Indonesia berada di `/` dan halaman bahasa Inggris di `/en/`.

## Pengembangan lokal

Gunakan Node.js 22 atau lebih baru.

```sh
npm ci
npm run dev
```

Konten kedua bahasa ada di `app/content.js`. Foto, gambar sertifikat, dan CV ada di `public/media/`.

## GitHub Pages

Repo ini menerbitkan GitHub Pages dari root branch `main`. Setelah mengubah situs, buat ulang ekspor statis dengan perintah berikut.

```sh
npm run prepare-pages
```

Perintah ini menjalankan build Next.js dan menyalin hasil dari `out/` ke root repo. Sertakan perubahan sumber dan hasil ekspor saat commit.
