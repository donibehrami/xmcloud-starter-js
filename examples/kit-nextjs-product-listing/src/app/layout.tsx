import './globals.css';
import { getThemingHtmlAttributes } from '@sitecore-content-sdk/nextjs';
import scConfig from 'sitecore.config';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      {...getThemingHtmlAttributes(scConfig.theming.mode)}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://edge-platform.sitecorecloud.io" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
