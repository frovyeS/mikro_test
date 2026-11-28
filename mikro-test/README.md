# Mikro Test

Cihaz ve tarayıcı yeteneklerini keşfeden, gizlilik öncelikli tanılama uygulaması. React + Vite.
Masaüstünde kenar çubuğu, mobilde alt sekme çubuğu ve alttan açılan test paneli kullanır. Tüm simgeler satır içi SVG'dir.

## Çalıştırma

```bash
npm install
npm run dev
```

## Dahil
- Genel bakış: ilerleme halkası, cihaz özeti, sonuç sayıları, rapor indirme, sonuçları silme
- 12 test: ekran (tam ekran dahil), dokunmatik (çoklu dokunma), klavye, fare, mikrofon, hoparlör, kamera, titreşim, sensörler (iOS izni dahil), tarayıcı, bağlantı, depolama
- Tarayıcı yetenekleri: gruplanmış destek listesi
- Açık / koyu / sistem teması, duyarlı arayüz, JSON rapor dışa aktarma

## Güvenlik ve sınırlamalar

Kamera ve mikrofon akışları test kapanırken durdurulur. Hiçbir veri sunucuya gönderilmez; sonuçlar yalnızca tarayıcıda saklanır. Donanımın kesin arıza teşhisi yapılmaz; sonuçlar gözlem temellidir. Sensör, titreşim ve medya API'leri tarayıcı, cihaz ve güvenli bağlam tarafından kısıtlanabilir.

## GitHub Pages
`.github/workflows/deploy.yml` her `main` commit'inde derleyip `dist/` çıktısını yayınlar. GitHub'da **Settings → Pages → Source → GitHub Actions** seçili olmalıdır. `vite.config.mjs` içindeki `base: './'` yolları göreli tutar.

Not: Kaynak proje depo ana dizinindedir (`src`, `index.html`, `package.json`). Bu klasördeki `vite.config.mjs`, kökteki kopyayla aynıdır.
