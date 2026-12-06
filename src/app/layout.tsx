import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--fuente",
});

export const metadata: Metadata = {
  title: "MELODÍA",
  description: "Tu estudio musical digital, tienda y lab todo-en-uno.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-tema="oscuro" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("tema");if(t)document.documentElement.dataset.tema=t}catch(e){}`,
          }}
        />
      </head>
      <body className={roboto.variable}>{children}</body>
    </html>
  );
}