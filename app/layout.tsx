import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ThemeSwitch from "@/components/theme-switch";
import ThemeContextProvider from "@/context/theme-context";
import { siteUrl } from "@/lib/data";
import { applyStoredTheme } from "@/lib/theme";

// Inter from the @fontsource-variable/inter package (SIL Open Font License),
// so the build downloads nothing
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
});

const title = "Eslam Mohamed, backend engineer";
const description =
  "Backend engineer working in Node.js and NestJS. I built the accounting service behind a Saudi property platform, integrated its tax e-invoicing, and before that built a live location tracking server.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: `(${applyStoredTheme})()` }}
        />
        {/* controls that need JavaScript are left out when it is off */}
        <noscript>
          <style>{`.needs-js { display: none !important; }`}</style>
        </noscript>
      </head>
      <body
        className={`${inter.className} bg-gray-50 text-gray-950 relative isolate pt-20 sm:pt-36 dark:bg-gray-900 dark:text-gray-100`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:!fixed focus:!left-3 focus:!top-3 focus:z-[1000] focus:rounded-full focus:bg-gray-900 focus:!px-5 focus:!py-3 focus:text-white"
        >
          Skip to content
        </a>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60rem] overflow-hidden"
        >
          <div className="bg-[#fbe2e3] absolute top-[-6rem] right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
          <div className="bg-[#dbd7fb] absolute top-[-1rem] left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div>
        </div>

        <ThemeContextProvider>
          <Header />
          {children}
          <Footer />
          <ThemeSwitch />
        </ThemeContextProvider>
      </body>
    </html>
  );
}
