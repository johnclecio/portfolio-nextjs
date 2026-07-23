import type { Metadata } from "next";
import "./globals.css";

import Header from "./components/Header/header";
import Footer from "./components/Footer/footer";


export const metadata: Metadata = {
  title: "Portfolio John Lima!",
  description: "Projetos, estudos e vida",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="floor-wrap" aria-hidden="true">
          <div className="floor"></div>
        </div>

        <div className="scanline" aria-hidden="true"></div>

        <div className="layout">
          <Header />

          {children}
            
          <Footer/>
        </div>
      </body>
    </html>
  );
}