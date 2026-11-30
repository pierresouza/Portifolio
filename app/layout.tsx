import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LocaleProvider } from "@/lib/i18n";
import Header from "../components/header";
import Footer from "../components/footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import JsonLd from "@/components/JsonLd";
import { rootMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  getPersonSchema,
  getProfessionalServiceSchema,
  getWebSiteSchema,
} from "@/lib/seo/json-ld";
import { siteConfig } from "@/lib/seo/site";

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const globalSchema = buildSchemaGraph([
  getPersonSchema(),
  getWebSiteSchema(),
  getProfessionalServiceSchema(),
]);

const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-N3JT6QR8";
const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
const gadsId = process.env.NEXT_PUBLIC_GADS_ID?.trim();
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.language} suppressHydrationWarning>
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              ${gaId ? `gtag('config', '${gaId}');` : ""}
              ${gadsId ? `gtag('config', '${gadsId}');` : ""}
            `,
          }}
        />
        <JsonLd data={globalSchema} />
        <meta
          name="google-site-verification"
          content={siteConfig.googleSiteVerification}
        />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Pular para o conteúdo principal
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LocaleProvider>
            <Header />
            <div id="main-content">{children}</div>
            <Script
              src="https://cdn.himetrica.com/tracker.js"
              data-api-key="hm_c4dcdbeefbdce2039aa0d02327677c405ed03fcc7fba1bbd"
              strategy="lazyOnload"
            />
            <Script
              src="https://cdn.himetrica.com/vitals.js"
              data-api-key="hm_c4dcdbeefbdce2039aa0d02327677c405ed03fcc7fba1bbd"
              strategy="lazyOnload"
            />
            <Script
              src="https://cdn.himetrica.com/errors.js"
              data-api-key="hm_c4dcdbeefbdce2039aa0d02327677c405ed03fcc7fba1bbd"
              strategy="lazyOnload"
            />
            {metaPixelId && (
              <Script id="meta-pixel-init" strategy="afterInteractive">
                {`
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '${metaPixelId}');
                  fbq('track', 'PageView');
                `}
              </Script>
            )}
            <Footer />
            <WhatsAppButton />
            <Analytics />
            <SpeedInsights />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
