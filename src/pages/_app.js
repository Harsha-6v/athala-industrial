import "@/styles/globals.css";
import Head from "next/head";
import { Poppins, Inter } from 'next/font/google'; 
import { useEffect } from "react"; // Import useEffect
import { useRouter } from "next/router"; // Import useRouter

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700'],
  variable: '--font-heading',
});

const inter = Inter({ 
  subsets: ['latin'], 
  weight: ['400', '500'],
  variable: '--font-body',    
});

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Fix: Force scroll to top on route change
  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo(0, 0);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <div className={`${poppins.variable} ${inter.variable} font-body`}>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Component {...pageProps} />
    </div>
  );
}