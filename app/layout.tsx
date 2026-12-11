import "./globals.css";
import "aos/dist/aos.css";
import { headers } from "next/headers";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let htmlLang = "vi";
  try {
    const hdrs = await headers();
    const xLocale = hdrs.get("x-locale") || hdrs.get("x-next-intl-locale") || "";
    if (xLocale.toLowerCase().startsWith("en")) {
      htmlLang = "en";
    }
  } catch {
    htmlLang = "vi";
  }

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        {/* Favicon */}
        <link rel="icon" type="image/jpeg" href="/logo.jpg?v=2" sizes="any" />
        <link rel="shortcut icon" type="image/jpeg" href="/logo.jpg?v=2" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo.jpg?v=2" />
        <link rel="icon" type="image/jpeg" sizes="32x32" href="/logo.jpg?v=2" />
        <link rel="icon" type="image/jpeg" sizes="16x16" href="/logo.jpg?v=2" />

        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Montserrat:wght@600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
