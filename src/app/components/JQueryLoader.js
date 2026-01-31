"use client"; // Ensures this runs on the client

import { useEffect } from "react";
import Script from "next/script";
import $ from "jquery";

export default function JQueryLoader() {
  useEffect(() => {
    window.$ = window.jQuery = $; // Ensure jQuery is globally available

    const scripts = [
    //   "/js/nicesellect.js",
/*       "/js/jquery.min.js",
      "/js/jquery-migrate-3.0.0.js",
      "/js/jquery-ui.min.js",
      "/js/popper.min.js",
      "/js/scrollup.js",
      "/js/onepage-nav.min.js",
      "/js/easing.js",
      "/js/bootstrap.min.js",
      "/js/slicknav.min.js",
      "/js/active.js", */
    ];

    scripts.forEach((src) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => console.log(`${src} loaded`);
      script.onerror = (err) => console.error(`${src} failed to load`, err);
      document.body.appendChild(script);

      // Cleanup on unmount
      return () => {
        document.body.removeChild(script);
      };
    });

  }, []);

  return (
    <>
      <Script 
        src="https://code.jquery.com/jquery-3.6.0.min.js" 
        strategy="beforeInteractive" 
        onLoad={() => console.log("jQuery loaded")}
      />
    </>
  );
}
