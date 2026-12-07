# DESTINATION: US

İki kişilik, beş duraklı romantik mini quiz sitesi.

## Dosyalar
- `index.html` — sayfa yapısı
- `style.css` — tasarım ve mobil uyumluluk
- `script.js` — sorular, cevap kontrolü ve geçişler

## Yerelde görüntüleme
`index.html` dosyasını tarayıcıda açman yeterli.

## GitHub Pages ile yayınlama
1. GitHub'da yeni bir repository oluştur.
2. ZIP içindeki üç dosyayı repository'nin ana dizinine yükle.
3. Repository içinde **Settings → Pages** bölümüne gir.
4. **Deploy from a branch** seçeneğini seç.
5. Branch olarak `main`, klasör olarak `/ (root)` seçip kaydet.
6. Birkaç dakika sonra GitHub Pages adresin hazır olur.

## İçeriği değiştirme
Sorular ve cevaplar `script.js` dosyasındaki `stops` dizisinde. Her soru için:
- `question`: soru metni
- `answers`: A, B, C, D seçenekleri
- `correct`: doğru cevabın sıfırdan başlayan sıra numarası (A=0, B=1, C=2, D=3)
- `success` / `miss`: doğru ve yanlış cevap sonrası gösterilen mesajlar

## Not
Google Fonts yazı tipleri internet bağlantısıyla yüklenir. Site temel işlevleriyle çevrimdışı da çalışır; yazı tipleri varsayılan fontlara döner.
