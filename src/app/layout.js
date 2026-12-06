import Script from 'next/script';
import localFont from 'next/font/local';
import { MotionProvider } from '@/components/portfolio/Motion';
import MenoaCursor from '@/components/menoa/MenoaCursor';
import MenoaSmoothScroll from '@/components/menoa/MenoaSmoothScroll';
import './globals.css';

const inter = localFont({
  src: [
    { path: './fonts/Inter-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Inter-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Inter-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/Inter-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

const interDisplay = localFont({
  src: [
    { path: './fonts/InterDisplay-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/InterDisplay-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/InterDisplay-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/InterDisplay-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter-display',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://portfolio-s-gilt.vercel.app'),
  title: {
    default: 'Sheelash Singh Bhadoriya — Senior Product Designer',
    template: '%s — Sheelash Singh Bhadoriya',
  },
  description:
    'Portfolio of Sheelash Singh Bhadoriya, Senior Product Designer based in Indore, India, with 6 years of experience designing SaaS platforms, web applications and mobile products.',
  keywords: [
    'Senior Product Designer',
    'Product Designer India',
    'UI/UX Designer',
    'SaaS Design',
    'Design Systems',
    'Sheelash Singh Bhadoriya',
  ],
  authors: [{ name: 'Sheelash Singh Bhadoriya' }],
  creator: 'Sheelash Singh Bhadoriya',
  openGraph: {
    title: 'Sheelash Singh Bhadoriya — Senior Product Designer',
    description:
      'Product Designer with 6 years of experience designing clear SaaS platforms, web products and mobile applications.',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/images/projects/artwork-e-commerce-platform/hero.webp', width: 1920, height: 1080 }],
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=5', sizes: 'any' },
      { url: '/favicon.svg?v=5', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png?v=5', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-touch-icon.png?v=5',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className} ${inter.variable} ${interDisplay.variable}`}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7S1N99XFBB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7S1N99XFBB');
          `}
        </Script>
      </head>
      <body>
        <MotionProvider>
          <MenoaSmoothScroll />
          <MenoaCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
