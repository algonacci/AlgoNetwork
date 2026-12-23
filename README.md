# AlgoNetwork
The source code of AlgoNetwork's website

test

## Hosting

Situs disajikan Cloudflare Workers Static Assets lewat Worker `algonetwork-id`. Merge ke `main` belum otomatis tayang: jalankan `npm run deploy` dari `main`.

```sh
npm run deploy    # astro build, lalu bunx wrangler deploy
```

Tidak ada skrip Worker, cron, D1, KV, atau R2: permintaan ke aset statis gratis dan tidak dihitung ke batas 100.000 permintaan per hari. Alamat `workers.dev` diberi `X-Robots-Tag: noindex` lewat `public/_headers`.
