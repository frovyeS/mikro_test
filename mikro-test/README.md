# Mikro Test

Browser tabanlı cihaz ve tarayıcı yetenekleri keşif MVP'si. React + Vite.

## Çalıştırma

```bash
npm install
npm run dev
```

## Dahil
- Dashboard, cihaz özeti, status badge'leri ve yerel sonuç saklama
- Ekran renk / gradient gözlem testi
- Touch ve pointer alanı, keyboard event gözlemi
- Mikrofon canlı RMS meter (ses kaydı yok; izin kullanıcı tarafından)
- Kamera preview (kayıt yok; izin kullanıcı tarafından)
- Kontrollü kısa speaker test tonu; kullanıcı stop kontrolü
- Kısa vibration API testi (destek varsa)
- Sensor events (API destekliyorsa)
- Tarayıcı API capability listesi, online/offline
- JSON rapor dışa aktarma, light/dark theme, responsive UI

## Güvenlik ve sınırlamalar

Kamera/mikrofon stream'leri test durdurulurken kapatılır. Donanımın kesin arıza teşhisi yapılmaz. İzin isteyen API'ler kullanıcı eylemiyle başlatılır. Sensör, vibration ve medya API'leri browser/device/secure context tarafından kısıtlanabilir. Test sonuçları gözlem temellidir. MVP'de PDF, gelişmiş otomatik test ve kapsamlı E2E/cihaz doğrulaması yoktur.

## GitHub Pages yayınlama

Bu proje React + Vite kaynak projesidir. Depo ana dizininde bulunan `.github/workflows/deploy.yml` dosyası GitHub Actions ile `npm install` ve `npm run build` çalıştırır; ardından yalnızca `dist/` çıktısını GitHub Pages'e gönderir. `vite.config` içindeki `base: './'` ayarı, depo adı altındaki Pages adreslerinde dosya yollarını göreli tutar.

GitHub'da **Settings → Pages → Source → GitHub Actions** seçin. Sonra varsayılan dalınıza (genellikle `main`) commit gönderin ve **Actions** sekmesindeki yayın işinin yeşil tikle tamamlanmasını bekleyin. Terminal kullanmanız gerekmez.
