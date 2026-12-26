import { cp, mkdir, writeFile } from 'node:fs/promises';
import { categories, posts } from './posts.mjs';

const output = new URL('../public/', import.meta.url);
const instagram = 'https://www.instagram.com/the.gamzece/';
const icons = {
  bubble: '<path d="M20.5 11.3a8.4 8.4 0 0 1-8.7 8.1 9.7 9.7 0 0 1-2.9-.4L4 21l1.3-4A7.8 7.8 0 0 1 3 11.3a8.8 8.8 0 0 1 17.5 0Z"/><path d="M8 11.5h.01m3.8 0h.01m3.8 0h.01" stroke-width="2.5"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01" stroke-width="2.5"/>',
  right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  left: '<path d="M20 12H5m6 6-6-6 6-6"/>'
};
const icon = (name) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const brand = `<a class="brand" href="/" aria-label="the gamzece ana sayfa"><span class="brand-icon">${icon('bubble')}</span><span>the gamzece<span class="brand-dot">.</span></span></a>`;
const social = `<a class="social" href="${instagram}" target="_blank" rel="noopener noreferrer">${icon('instagram')} <span>Instagram</span></a>`;

function layout({ title, description, content, home = false }) {
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="${home ? 'website' : 'article'}">
  <meta property="og:locale" content="tr_TR">
  <meta name="theme-color" content="#f8f6ef">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/style.css">
  ${home ? '<script src="/assets/filters.js" defer></script>' : ''}
</head>
<body>
  <a class="skip" href="#icerik">İçeriğe geç</a>
  <header class="site-header">
    <div class="shell header-inner">
      ${brand}
      <nav aria-label="Ana menü"><a href="/#yazilar">Blog</a><a href="/#hakkinda">Hakkında</a></nav>
      ${social}
    </div>
  </header>
  ${content}
  <footer class="site-footer">
    <div class="shell footer-inner">${brand}<p>Dil, konuşma ve iletişim üzerine.</p>${social}</div>
  </footer>
</body>
</html>`;
}

function postCard(post) {
  return `<article class="post-card" data-category="${post.category}">
    <a class="card-link" href="/yazilar/${post.slug}/">
      <div class="card-image"><img src="/assets/${post.image}" alt="${post.alt}" width="720" height="480" loading="lazy"></div>
      <div class="card-body">
        <p class="eyebrow">${post.category}</p>
        <h3>${post.title}</h3>
        <p class="card-summary">${post.summary}</p>
        <span class="card-more">Yazıyı oku ${icon('diagonal')}</span>
      </div>
    </a>
  </article>`;
}

const home = layout({
  title: 'the gamzece · Dil ve Konuşma Terapisi Blogu',
  description: 'Gamze’nin dil gelişimi, konuşma ve iletişim üzerine Türkçe blogu.',
  home: true,
  content: `<main id="icerik">
    <section class="shell hero" aria-labelledby="baslik">
      <div class="hero-copy">
        <p class="eyebrow hero-label"><span></span> Dil ve Konuşma Terapisi Blogu</p>
        <h1 id="baslik">Küçük kelimeler,<br><em>büyük bağlar.</em></h1>
        <p class="hero-description">Merhaba, ben Gamze. Dil gelişimi, konuşma ve iletişim üzerine ailelere eşlik edecek yazılar ve günlük hayattan fikirler paylaşıyorum.</p>
        <a class="primary" href="#yazilar">Yazıları keşfet ${icon('right')}</a>
      </div>
      <div class="hero-photo"><img src="/assets/hero.jpg" width="1200" height="800" alt="Bir resimli kitap, ahşap harf blokları ve pembe bir konuşma balonu" fetchpriority="high"></div>
    </section>
    <section class="shell posts" id="yazilar" aria-labelledby="yazi-basligi">
      <div class="section-top">
        <h2 id="yazi-basligi">Son yazılar</h2>
        <div class="filters" role="group" aria-label="Yazı kategorileri" hidden>
          <button type="button" aria-pressed="true" data-filter="">Tümü</button>
          ${categories.map((category) => `<button type="button" aria-pressed="false" data-filter="${category}">${category}</button>`).join('')}
        </div>
      </div>
      <p class="visually-hidden" role="status" id="filtre-sonucu"></p>
      <div class="post-grid">${posts.map(postCard).join('')}</div>
    </section>
    <section class="shell about" id="hakkinda" aria-labelledby="hakkinda-basligi">
      <div class="about-mark">${icon('bubble')}</div>
      <div><h2 id="hakkinda-basligi">Merhaba, ben Gamze.</h2>
        <p>Dil ve konuşma terapistiyim. Bu blogda çocukların dil gelişimini ve ailelerin iletişimi desteklemek için günlük yaşamda neler yapabileceğini ele alıyorum.</p>
        <a class="plain-link" href="${instagram}" target="_blank" rel="noopener noreferrer">@the.gamzece ${icon('diagonal')}</a>
      </div>
    </section>
  </main>`
});

await mkdir(output, { recursive: true });
await cp(new URL('./assets/', import.meta.url), new URL('assets/', output), { recursive: true });
await writeFile(new URL('index.html', output), home);

for (const post of posts) {
  const directory = new URL(`yazilar/${post.slug}/`, output);
  await mkdir(directory, { recursive: true });
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  await writeFile(new URL('index.html', directory), layout({
    title: `${post.title} · the gamzece`,
    description: post.summary,
    content: `<main id="icerik" class="article-page">
      <article class="reading">
        <a class="plain-link back-link" href="/#yazilar">${icon('left')} Tüm yazılar</a>
        <p class="eyebrow">${post.category}</p>
        <h1>${post.title}</h1>
        <p class="article-summary">${post.summary}</p>
        <img class="article-image" src="/assets/${post.image}" alt="${post.alt}" width="720" height="480" fetchpriority="high">
        <div class="article-body">
          ${post.sections.map(([heading, paragraph]) => `${heading ? `<h2>${heading}</h2>` : ''}<p>${paragraph}</p>`).join('')}
          <p class="article-source"><strong>Kaynak</strong><br><a href="${post.source[1]}">${post.source[0]}</a></p>
        </div>
        <a class="next-link" href="/yazilar/${next.slug}/"><span><small>Sıradaki yazı</small><strong>${next.title}</strong></span>${icon('right')}</a>
      </article>
    </main>`
  }));
}

await writeFile(new URL('404.html', output), layout({
  title: 'Sayfa bulunamadı · the gamzece',
  description: 'Aradığınız sayfa bulunamadı.',
  content: `<main id="icerik" class="shell not-found"><h1>Sayfa bulunamadı.</h1><a class="primary" href="/">Ana sayfaya dön ${icon('right')}</a></main>`
}));
