import { Alata, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "../../public/css/bootstrap.css";
import "../../public/css/magnific-popup.min.css";
import "../../public/css/font-awesome.css";
import "../../public/css/themify-icons.css";
import "../../public/css/animate.css";
import "../../public/css/reset.css";
import "../../public/css/jquery.fancybox.min.css";
import "../../public/css/jquery-ui.css";
import "../../public/css/nice-select.css";
import "../../public/css/slicknav.min.css";
import "../../public/css/responsive.css";
import "../../public/css/style.css";
import NavigationEvents from "./components/NavigationEvents";
import { Suspense } from "react";
import "./globals.css";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import Header from "./components/header";
import Footer from "./components/footer";
import Loader from "./loading";
import { StoreProvider } from "@/redux/storeProvider";
import JQueryLoader from "./components/JQueryLoader";

const alata = Alata({ weight: '400', subsets: ["latin"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ['400'],
  style: ['italic', 'normal'],
  variable: '--font-playfair'
});


export const metadata = {
  title: "Riwaa Store – Branded Watches, Wallets & Shades | Luxury & Sale Deals Pakistan",
  description:
    "Upgrade your style with branded watches, leather wallets, and trendy shades at Riwaa Store. Luxury & budget options, exclusive discounts, cash on delivery, and nationwide shipping in Pakistan.",
  alternates: {
    canonical: "https://www.riwaastore.com",
  },
  openGraph: {
    title: "Riwaa Store – Branded Watches, Wallets & Shades | Luxury & Sale Deals Pakistan",
    description:
      "Upgrade your style with branded watches, leather wallets, and trendy shades at Riwaa Store. Luxury & budget options, exclusive discounts, cash on delivery, and nationwide shipping in Pakistan.",
    url: "https://www.riwaastore.com",
    siteName: "Riwaastore",
    type: "website",
    images: [
      {
        url: "https://riwaastore.com/favicon/favicon-96x96.png",
        width: 1200,
        height: 630,
        alt: "Riwaa Store – Branded Watches, Wallets & Shades | Luxury & Sale Deals Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Riwaa Store – Branded Watches, Wallets & Shades | Luxury & Sale Deals Pakistan",
    description:
      "Upgrade your style with branded watches, leather wallets, and trendy shades at Riwaa Store. Luxury & budget options, exclusive discounts, cash on delivery, and nationwide shipping in Pakistan.",
    images: ["https://riwaastore.com/favicon/favicon-96x96.png"],
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="keywords" content="Branded Watches, Wallets, stylish Watches, affordable luxury, Riwaastore, Watches shop, Watches shop in pakistan, artificial Wallets shop in pakistan" />
        <link rel="canonical" href="https://www.riwaastore.com/..." />
        <link rel="icon" type="image/png" href="/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="icon" href="/favicon/favicon.ico" type="image/x-icon" sizes="16x16" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="facebook-domain-verification" content="qlfubfnn0d8p7utcsgbgj0jbmszxgy" />
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');; "‌")
            fbq('init', '1753837028670340');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript><img height="1" width="1" style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=1753837028670340&ev=PageView&noscript=1"
        /></noscript>
        <Script id="google-tag" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PLH4F9CC');
          `}
        </Script>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PLH4F9CC"
          height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe></noscript>


        {/* Google Tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WNSWWTBM5D"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WNSWWTBM5D');
          `}
        </Script>

      </head>
      <body className={`${alata.className} ${playfair.variable}`}>
        <StoreProvider>
          <ToastContainer />
          <Suspense fallback={null}>
            <NavigationEvents />
          </Suspense>
          <Header />
          <JQueryLoader />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
