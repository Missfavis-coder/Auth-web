import { Metadata } from 'next'

const defaultOpenGraph = {
  type: 'website',
  siteName: 'Tekcify',
  url: 'https://tekcify.com',
  images: [
    {
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Tekcify',
    },
  ],
}

const defaultTwitter = {
  card: 'summary_large_image',
  site: '@username',
  creator: '@username',
  images: ['/og-image.png'],
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://tekcify.com'),
  title: {
    default: 'Tekcify',
    template: '%s | Tekcify',
  },
  description: 'Tekcify PMD – modern product management dashboard and tools.',
  keywords: ['Tekcify', 'PMD', 'dashboard', 'product management'],
  authors: [{ name: 'Tekcify' }],
  creator: 'Tekcify',
  publisher: 'Tekcify',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: defaultOpenGraph,
  twitter: defaultTwitter,
  icons: {
    icon: '/logo/favicon.ico',
    shortcut: '/logo/favicon.ico',
    apple: '/logo/favicon.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const pageMetadata = {
  home: {
    title: 'Home - Tekcify',
    description: 'Tekcify PMD home.',
  },
  about: {
    title: 'About - Tekcify',
    description: 'Learn more about Tekcify.',
  },
 
  privacy: {
    title: 'Privacy Policy - Tekcify',
    description: 'Learn how Tekcify protects your privacy and manages data.',
  }
} 