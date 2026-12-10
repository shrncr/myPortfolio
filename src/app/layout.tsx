import type { Metadata } from "next";
import { Inter, Merriweather, Fira_Code, Libre_Baskerville, Nunito_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "700", "900"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Sara Hern-Car | Software Engineer, Researcher & Speaker",
    template: "%s | Sara Hern-Car",
  },
  description: "Solutions Architect II for IBM watsonx at TD SYNNEX. Projects, research, talks and writing on agentic AI, watsonx Orchestrate and theory of computation.",
  keywords: ["Solutions Architect", "IBM watsonx", "watsonx Orchestrate", "Agentic AI", "Software Engineer", "Theory of Computation"],
  authors: [{ name: "Sara Hern-Car" }],
  openGraph: {
    title: "Sara Hern-Car | Software Engineer, Researcher & Speaker",
    description: "Solutions Architect II for IBM watsonx at TD SYNNEX. Projects, research, talks and writing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${merriweather.variable} ${firaCode.variable} ${baskerville.variable} ${nunitoSans.variable} font-sans antialiased`}
      >
        {/* Skip to Content Link for Accessibility */}
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        
        <main id="main-content">
          {children}
        </main>
      </body>
    </html>
  );
}
