
import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Page from "./components/Page";



export const metadata: Metadata = {
  title: "Portfolio John Lima!",
  description: "projetos, estudos e vida",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        <div className="floor-wrap" aria-hidden="true">
        <div className="floor"></div>
        </div>
        <div className="scanline" aria-hidden="true"></div>
        <div className="layout">
        <Header/>
        {children}
        <Page/> 
        <Footer/>

        </div>
       
        </body>
    </html>
  );
}
