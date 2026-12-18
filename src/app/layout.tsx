import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Shop Ledger",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <strong>Shop Ledger</strong>
        </header>
        {children}
      </body>
    </html>
  );
}
