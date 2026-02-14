'use client';

import { firebaseConfig } from '@/firebase/config';
import Script from 'next/script';

export function Analytics() {
    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${firebaseConfig.measurementId}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${firebaseConfig.measurementId}');
                `}
            </Script>
        </>
    );
}
