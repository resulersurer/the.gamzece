# the gamzece

Gamze’nin dil ve konuşma terapisi üzerine statik Türkçe blogu.

## Yerel önizleme

Node.js ile `npm run dev` komutunu çalıştırıp `http://127.0.0.1:3000` adresini aç. Üretim dosyalarını oluşturmak için `npm run build` komutunu kullan. HTML ve görseller `public/` klasörüne yazılır.

## Yazı ekleme

`src/posts.mjs` dosyasındaki bir yazıyı örnek al. Yeni yazıya benzersiz bir `slug`, başlık, özet, kategori, görsel, alternatif metin, kaynak ve bölümler ekle. Görseli `src/assets/` klasörüne koy. Yazılar ana sayfada dosyadaki sırayla görünür. Sonucu görmek için önizlemeyi yeniden başlat.

## Vercel

Proje klasörünü bir Git deposuna ekle ve depoyu Vercel Dashboard üzerinden içe aktar. Projede yer alan `vercel.json`, `npm run build` komutunu ve `public` çıktı klasörünü ayarlar. Ortam değişkeni gerekmez. Git kullanmadan yayımlamak için önce `npm run build` çalıştırıp oluşan `public/` klasörünü Vercel Drop’a yükleyebilirsin.

[Vercel derleme ayarları](https://vercel.com/docs/builds/configure-a-build) · [Vercel Drop](https://vercel.com/changelog/vercel-drop)

## Görseller

Yerleşik ImageGen aracıyla üretilen fotoğraflar `src/assets/` altında yer alır. Kullanılan istemler aşağıdadır.

- `hero.jpg` — Use case: photorealistic-natural. Editorial still-life photograph for a warm sophisticated Turkish speech and language therapy blog, landscape 3:2. Top-down near overhead view on warm ivory linen with hazy late afternoon sun and soft angled shadows. Large open cream children's picture book centered toward the right, delightful simple illustrations of a pear and tiny leaves, no legible words. Around the book a couple of natural wood alphabet cubes with simple individual A and B, a small dusty rose speech bubble shaped wooden toy at left, a thin olive sprig at top right. Understated palette of cream, warm wood, dusty pink and olive. Natural photographic detail, elegant indie print magazine art direction, calm, uncluttered, large objects, no people, no watermark, no logos or overlay text.
- `oyun.jpg` — Use case: photorealistic-natural. Wide landscape photograph, editorial still-life for an indie Turkish speech therapy blog article cover. A small stack of chunky natural wood toddler building blocks with one arch and muted ochre, moss and pink pieces, on a warm pale sandstone tabletop, no markings. Top down, close framing, object centered, understated and tactile, gentle natural sunlight, clean background, warm colors, no human, no watermark, no graphic overlays.
- `gelisim.jpg` — Use case: photorealistic-natural. Wide landscape photograph, editorial still-life for an indie Turkish speech therapy blog article cover. A pair of softly contoured chunky handcrafted wooden speech bubble silhouettes, one pale rose and one honey, resting on pink clay colored paper, no lettering. Top down, close framing, object centered, understated and tactile, gentle natural sunlight, clean background, warm colors, no human, no watermark, no graphic overlays.
- `kitap.jpg` — Use case: photorealistic-natural. Wide landscape photograph, editorial still-life for an indie Turkish speech therapy blog article cover. A small open children’s picture book with a softly painted leaf and bird and unreadable fine lines, on muted pale sage linen with a leafy sprig, no legible lettering. Top down, close framing, object centered, understated and tactile, gentle natural sunlight, clean background, warm colors, no human, no watermark, no graphic overlays.
