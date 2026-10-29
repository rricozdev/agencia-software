import "./globals.css";
import { archivo, openSans } from "./fonts";

const title = "Zenkro — Diseño y desarrollo web";
const description =
  "Zenkro es un estudio de diseño y desarrollo web. Creamos sitios a medida, tiendas online e identidades digitales que convierten visitas en clientes.";

export const metadata = {
  title,
  description,
  keywords: [
    "diseño web",
    "desarrollo web",
    "estudio de diseño",
    "comercio electrónico",
    "identidad de marca",
    "SEO",
    "Zenkro",
  ],
  authors: [{ name: "Zenkro" }],
  creator: "Zenkro",
  publisher: "Zenkro",
  openGraph: {
    title,
    description,
    locale: "es_ES",
    type: "website",
    siteName: "Zenkro",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8efe1",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${archivo.variable} ${openSans.variable}`}>
      <body>
        <a className="skipLink" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
