# Yenimahalle Gelişim · Android ve iOS uygulaması

Uygulama, canlı siteyi (https://tnr-dotcom.github.io/Yenimahalle-Belediyesi-S.K./) kendi penceresinde açar.
Yeni yarış sonuçları siteye eklendiği anda uygulamada da görünür. **Veri güncellemesi için mağazaya yeni sürüm gerekmez.**
Yeni sürüm yalnızca uygulamanın adı, simgesi veya kabuğu değişirse gerekir.

- Uygulama kimliği: `io.github.tnrdotcom.yenimahalle`
- Ad: Yenimahalle Gelişim
- Gizlilik sayfası: https://tnr-dotcom.github.io/Yenimahalle-Belediyesi-S.K./gizlilik.html
- İnternet yokken: site son açılan hâlini gösterir; hiç açılmamışsa `www/hata.html` görünür.

## Otomatik derleme (GitHub Actions)

`mobil/` klasöründe her değişiklikte, veya **Actions → Mobil uygulama → Run workflow** ile:

| Çıktı | Ne işe yarar |
|---|---|
| `android-test-apk` | Android telefona doğrudan kurulup denenebilir (mağazasız). |
| `android-google-play-aab` | Google Play’e yüklenecek paket. Yalnızca imza anahtarı eklendiyse üretilir. |
| iOS kontrolü | iOS projesinin derlendiğini doğrular. App Store paketi Mac’te Xcode ile hazırlanır. |

### Google Play imza anahtarı (bir kez)

```sh
keytool -genkeypair -v -keystore upload.jks -alias yenimahalle -keyalg RSA -keysize 2048 -validity 10000
base64 -i upload.jks | pbcopy   # Mac: panoya kopyalar
```

GitHub → Settings → Secrets and variables → Actions içine ekleyin:
`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`yenimahalle`), `ANDROID_KEY_PASSWORD`.
`upload.jks` dosyasını ve şifreyi güvenli yerde saklayın; depoya koymayın.

## iOS (Mac’te)

```sh
cd mobil
npm ci
npx cap sync ios
npx cap open ios        # Xcode açılır
```

Xcode’da: App → Signing & Capabilities → Team = Apple Developer hesabınız.
Product → Archive → Distribute App → App Store Connect → Upload.

## Geliştirici notları

- Capacitor 9 (Node 24, Java 21). Simge ve açılış ekranı kaynakları `assets/`; yeniden üretmek için `npm run assets`.
- `capacitor.config.json` → `server.url` canlı site. `appendUserAgent: YenimahalleApp` sayesinde site, uygulama içindeyken “Yükle” düğmesini gizler.
- iOS’ta `WKAppBoundDomains` + `limitsNavigationsToAppBoundDomains` açık; bu, sitenin çevrimdışı kopyasının (service worker) uygulamada da çalışmasını sağlar.
