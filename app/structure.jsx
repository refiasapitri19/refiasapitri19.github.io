import './styles.css';

const siteUrl = 'https://refiasapitri19.github.io';

export function getPageMetadata(lang, copy) {
  return {
    metadataBase: new URL(siteUrl),
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: lang === 'en' ? '/en/' : '/',
      languages: { id: '/', en: '/en/', 'x-default': '/' },
    },
    openGraph: {
      type: 'website',
      locale: lang === 'en' ? 'en_US' : 'id_ID',
      url: lang === 'en' ? '/en/' : '/',
      title: copy.title,
      description: copy.description,
      siteName: 'Refia Sapitri',
      images: [{ url: '/media/refia-sapitri.webp', width: 931, height: 1160, alt: 'Refia Sapitri' }],
    },
    twitter: {
      card: 'summary',
      title: copy.title,
      description: copy.description,
      images: ['/media/refia-sapitri.webp'],
    },
    icons: { icon: '/icon.svg' },
  };
}

const setInitialTheme = `(() => {
  let theme;
  try { theme = localStorage.getItem('refia-theme'); } catch {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();`;

export function RootLayout({ lang, children }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setInitialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
