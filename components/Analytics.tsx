import Script from 'next/script';

/** GA4 loader, shared by both root layouts (English and Arabic). */
export function Analytics() {
  return (
    <>
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-PV0DEWF85F" strategy="afterInteractive" />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            // Visiting with ?internal=1 marks this browser as our own traffic; ?internal=0 clears it.
            var internal = false;
            try {
              var flag = new URLSearchParams(window.location.search).get('internal');
              if (flag === '1') window.localStorage.setItem('dtz-internal', '1');
              if (flag === '0') window.localStorage.removeItem('dtz-internal');
              internal = window.localStorage.getItem('dtz-internal') === '1';
            } catch (e) {}
            gtag('js', new Date());
            gtag('config', 'G-PV0DEWF85F', internal ? { traffic_type: 'internal' } : {});
          `,
        }}
      />
    </>
  );
}
