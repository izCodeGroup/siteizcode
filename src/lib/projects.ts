export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  url?: string;
  tags: string[];
  media: { src: string; alt: string; kind?: "image" | "video"; position?: string };
};

export const projects: Project[] = [
  {
    id: "02",
    title: "Landing Page Profissional",
    category: "Saúde e estética",
    description:
      "Landing page para apresentar o atendimento com clareza, elevar a confiança e conduzir o visitante até o agendamento.",
    tags: ["Landing page", "Conversão"],
    media: { src: "/fotolandingpage.png", alt: "Hero da landing page profissional", position: "center" },
  },
  {
    id: "03",
    title: "Sistemas Desktop",
    category: "Turismo · Gestão",
    url: "https://gestortrip.vercel.app/",
    description:
      "Sistema para agências e organizadores de excursões: clientes, viagens e pagamentos em um só lugar, sem precisar de internet.",
    tags: ["Desktop", "Offline"],
    media: { src: "/demoog.mp4", alt: "Demonstração do sistema desktop de viagens", kind: "video" },
  },
  {
    id: "04",
    title: "E-commerce",
    category: "Loja virtual",
    url: "https://noowaystore.vercel.app/",
    description: "Loja virtual moderna, com vitrine direta e elegante, pensada para transformar navegação em compra.",
    tags: ["Storefront", "Catálogo"],
    media: {
      src: "/Captura%20de%20tela%202026-06-11%20203321.png",
      alt: "Vitrine da Nooway Store",
      position: "center top",
    },
  },
  {
    id: "05",
    title: "Link Bio Profissional",
    category: "Mobile-first",
    description: "Página mobile-first que centraliza WhatsApp, Instagram, catálogo e contatos numa experiência direta.",
    tags: ["Link Bio", "Contatos"],
    media: { src: "/linkbio-1.png", alt: "Link Bio profissional", position: "center top" },
  },
];

export const VELORA_URL = "https://veloralp-six.vercel.app/";
