# pure-tr

Pure CSS (Yahoo) için Türkçe form validation yardımcısı ve hazır Türkçe arayüz örnekleri.

> Pure pure CSS'tir, JS bileşeni yoktur. Bu paket Pure formlarını Türkçe HTML5 validation mesajlarıyla çalıştırır + örnek şablonlar verir.

## Kurulum

```bash
npm install pure-tr
```

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/purecss@3.0.0/build/pure-min.css">
<script src="pure-tr.js"></script>
<script>PureTR.autoInit();</script>
```

## Ne yapar?

- `form.pure-form` elemanlarındaki HTML5 validation mesajlarını Türkçe yapar:
  - "Bu alan zorunludur"
  - "Geçerli bir e-posta giriniz"
  - "Çok kısa" / "Çok uzun"
  
## Hazır Türkçe Örnekler

`examples/index.html`:
- Yatay menü
- Stacked form (e-posta, şehir, kabul kutusu)
- Türkçe karakterli tablo

## API

- `PureTR.strings` — Türkçe metinler
- `PureTR.setupValidationMessages(form)` — form'a Türkçe HTML5 validation kurar
- `PureTR.autoInit()` — `form.pure-form`'ları otomatik bulup kurar

## Lisans

MIT © İsmail Hakkı Eren

---

# pure-tr (English)

Turkish helper for Pure CSS (Yahoo) — translates HTML5 form validation messages and provides Turkish UI snippets.
