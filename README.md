# Staj ve İş İlanı Panosu

- **Ad Soyad:** İhsan Taha Bulut
- **GitHub Pages:** https://bihsantaha.github.io/webtek-ilan-panosu/

## Adım Adım Yaptıklarım

- **Adım 0:** `webtek-ilan-panosu` adlı herkese açık depoyu açıp GitHub Pages yayınını etkinleştirdim.
- **Adım 1:** `index.html` içinde `header`, `nav`, `main`, `section` ve `footer` ile sayfanın anlamsal iskeletini kurdum.
- **Adım 2:** `#basvuru` formunu HTML5 doğrulama kurallarıyla hazırladım ve gönderim davranışını `form.js` dosyasına yazdım.
- **Adım 3:** `stil.css` içinde `:root` üzerinde kendi tonumla (`41`) `--ton` ve `--ana` değişkenlerini tanımladım.
- **Adım 4:** İlan listesini mobil öncelikli CSS Grid ile küçük ekranda tek sütun, geniş ekranda 2 ve 3 sütun olacak şekilde düzenledim.
- **Adım 5:** `ilanlar.json` dosyasına 9 ve 10 numaralı kendi ilanlarımı ekledim, `app.js` içindeki veri çekme kısımlarını tamamladım.
- **Adım 6:** `#alan` ve `#arama` denetimlerini ekleyip birlikte ve büyük/küçük harf duyarsız çalışacak şekilde bağladım.
- **Adım 7:** Kartlara `.basvur` düğmesi, başlığa `#liste-sayisi` sayacı ekledim ve listeyi `localStorage` içinde `basvuracaklarim` anahtarıyla sakladım.
- **Adım 8:** Veri çekme kodunu `veri.js` modülüne ayırıp `app.js` içine `import` ettim ve HTML'de `type="module"` kullandım.

## Yapay Zekâ Kullanımı

Bazı CSS düzenlemelerinde, Türkçe büyük/küçük harf dönüşümünde ve hata yakalama kısımlarında yapay zekâdan destek aldım; kodun tamamını inceleyip Live Server üzerinde test ederek ekledim.