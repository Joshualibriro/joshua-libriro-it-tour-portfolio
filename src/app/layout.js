import { JetBrains_Mono, VT323 } from "next/font/google";
import "./globals.css";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const display = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Joshua Libriro | IT Educational Tour '26 Portfolio",
  description:
    "Personal portfolio documenting Joshua Libriro's IT Educational Tour learning and experiences at Jairosoft, INC and PLDT VITRO, INC.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved light/dark choice before first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-term-void text-term-glow font-mono antialiased selection:bg-term-green selection:text-term-void">
        {children}
      </body>
    </html>
  );
}
