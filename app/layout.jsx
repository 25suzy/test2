import "./globals.css";
import { Manrope } from "next/font/google";

export const metadata = {
  title: "Fineroo — Demo",
  description: "Demo clone layout (placeholders).",
};

const manrope = Manrope({ subsets: ["latin"], weight: ["400","500","600","700"], display: "swap" });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.className} min-h-screen bg-gray-50 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
