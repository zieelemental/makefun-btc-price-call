# BUILD-REPORT — Bitcoin Price Call: One Number, One Case

- **Bounty:** `u-azazex-bitcoin-price-call-one-number-one-case-95e06b78` — "Bitcoin Price Call: One Number, One Case", $2, Growth
- **Deadline:** 5 Des 2026 13:49:48 UTC (20:49 WIB)
- **Entry fee:** null (gratis, terverifikasi dari requirements.json)
- **Status:** dibangun LOKAL saja — belum submit, belum push, belum git init, wallet/keypair tidak disentuh.

## Entry pemenang (239 karakter, 241 byte)

> Bitcoin $51,300 at 21:00 WIB 5 Dec 2026. After a -12% quantum-panic crash to $50,730 and RSI 19, selling exhausts but buyers won't chase $54,759 resistance — price grinds to $51,176 support. Wrong if BTC reclaims $54,759 or breaks $50,700.

- **Skor:** 35/35 (definite 3, concrete 3, path 3, risk 3, tight 2)
- **sha256:** `88012904ab0699bde04d7d60ac3af5bbf96ea05a4fe889777ba6cbd8f8e9225e`

## Logika call

- Dasar harga terverifikasi 4 Des 2026 ~02:30 UTC: BTC ~$52,200–$52,750, open ~$59,397, jatuh ~-12% dalam 24 jam, low ~$50,730; pemicu peringatan enkripsi kuantum AS (~$200 miliar kapitalisasi kripto hilang, likuidasi >$2,64 miliar); Fear & Greed 6 (Extreme Fear); RSI harian 19 (oversold); support $51,176 lalu $50,671; resistance $54,759.
- Tesis: penjualan kehabisan tenaga (RSI 19, Fear & Greed 6) tapi pembeli tak berani mengejar resistance $54,759 — harga merayap turun ke support pertama $51,176; call $51,300 duduk tepat di atas support itu.
- Invalidasi dua arah: reclaim $54,759 (bullish) atau jebol $50,700 (bearish lanjut).

## Kandidat lain (di main.ts, kalah skor)

| # | Call | Skor | Alasan kalah |
|---|------|------|--------------|
| 2 | $52,400 | 32 | "coils near $52,200" menjelaskan stall, bukan kenapa angka tepat $52,400 |
| 5 | $51,176 | 33 | jalur ke angka paling bersih (call = support), tapi invalidasi hanya satu arah |
| 3 | $50,900 | 30 | angka tak mengikuti alur (menuju $50,671 tapi berhenti di $50,900), invalidasi satu arah |
| 4 | $54,800 | 25 | "classic snapback" label pola, bukan jalur level; risiko hanya downside |

## Verifikasi

- `main.ts`: Node stdlib saja, tanpa network, tanpa randomness, deterministik. 5 kandidat dinilai per kriteria juri, skor tertinggi menang, tie → kandidat paling awal. Gate: 1–280 karakter, UTF-8 bersih, bukan whitespace saja, satu baris.
- Dijalankan 2× lokal (`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`): output **IDENTIK**, sha256 sama pada kedua run.
- Read-back byte-identik + cetak sha256 di setiap run.
- `entry.txt` di root entry adalah salinan hasil run lokal (241 byte, tanpa trailing newline).

## File

- `main.ts` — program hand-in
- `entry.txt` — hasil run lokal
- `README.md` — dari template resmi requirements (3 badge live + referral `yxvetxp5`, repo `makefun-btc-price-call`)
- `LICENSE` — MIT, disalin dari entry The Router's Alibi
