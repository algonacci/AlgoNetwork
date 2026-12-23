# AlgoNetwork
The source code of AlgoNetwork's website

test

## Hosting

Hosting sedang dipindah ke Cloudflare Workers Static Assets. Sampai domain dialihkan, algonetwork.id tetap disajikan Vercel dari `main`.

```sh
npm run deploy    # astro build, lalu bunx wrangler deploy
```

Tidak ada skrip Worker, cron, D1, KV, atau R2: permintaan ke aset statis gratis dan tidak dihitung ke batas 100.000 permintaan per hari. Alamat `workers.dev` diberi `X-Robots-Tag: noindex` lewat `public/_headers`.
