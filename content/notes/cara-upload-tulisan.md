---
external: false
draft: false
title: Cara upload tulisan
description: Hello World
date: 2025-12-23
---

Pertama, terdapat konfigurasi file yang perlu disetting. Konfigurasi ini terletak di bagian paling atas teks.

```
---
/* Apakah ini adalah tulisan yang berada di tempat lain (medium, linkedin)?
Jika benar, maka set external ke true. */
external: false
/* Jika external : true, jangan lupa tambahkan url nya. */
url: https://medium.com/alvinreihans/some-article
/* Jika draft : true, maka tulisan tidak akan dimuat. */
draft: false
/* Judul. */
title: Hello World
/* Deskripsi (saya juga bingung apa fungsi deskripsi). */
description: It's a beautiful world out there.
/* Tanggal tulisan. */
date: 2022-11-05
---
```

Setelah konfigurasi selesai, kita bisa menulis seperti layaknya menulis pada file markdown biasa.
