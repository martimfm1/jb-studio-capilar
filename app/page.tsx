import type { Metadata } from "next";
import JBWebsite from "@/components/jb-website";

export const metadata: Metadata = {
  title: "JB Studio Capilar | Barbearia em Alcabideche e Sintra",
  description:
    "Dois espaços. Um padrão de excelência. Conheça os serviços de cabelo, barba e soluções capilares da JB e marque online pela Fresha."
};

const localBusinessData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BarberShop",
      name: "JB Studio Capilar",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Cesaltina Fialho Gouveia, 199",
        postalCode: "2645-038",
        addressLocality: "Alcabideche",
        addressCountry: "PT"
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday"
          ],
          opens: "09:00",
          closes: "20:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "https://schema.org/Saturday",
          opens: "09:00",
          closes: "19:00"
        }
      ]
    },
    {
      "@type": "BarberShop",
      name: "JB Barbearia Moderna",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenida Chaby Pinheiro, 18",
        postalCode: "2725-397",
        addressLocality: "Algueirão-Mem Martins",
        addressCountry: "PT"
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday"
          ],
          opens: "09:00",
          closes: "21:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "https://schema.org/Saturday",
          opens: "09:00",
          closes: "19:00"
        }
      ]
    }
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
      <JBWebsite />
    </>
  );
}
