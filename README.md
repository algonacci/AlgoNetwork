# AlgoNetwork
The source code of AlgoNetwork's website

test

## Hosting

Situs disajikan Cloudflare Workers Static Assets lewat Worker `algonetwork-id`. Merge ke `main` sengaja tidak otomatis tayang: owner memicu deploy sendiri dari `main` dengan perintah di bawah.

```sh
npm run build && bunx wrangler deploy    # sama dengan npm run deploy
```

Tidak ada skrip Worker, cron, D1, KV, atau R2: permintaan ke aset statis gratis dan tidak dihitung ke batas 100.000 permintaan per hari. Alamat `workers.dev` diberi `X-Robots-Tag: noindex` lewat `public/_headers`.
