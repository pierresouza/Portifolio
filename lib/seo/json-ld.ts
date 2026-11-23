import { siteConfig } from "./site";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function getPersonSchema() {
  return {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.author.name,
    image: {
      "@type": "ImageObject",
      inLanguage: siteConfig.language,
      url: `${siteConfig.url}/profile_photo.jpeg`,
      caption: siteConfig.author.name,
    },
    description: siteConfig.description,
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
    url: siteConfig.url,
    jobTitle: siteConfig.jobTitle,
    email: siteConfig.email,
    telephone: "+5511975310001",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: "SP",
      addressCountry: siteConfig.location.countryCode,
    },
    knowsAbout: [
      "Criação de Sites",
      "Landing Pages",
      "Sites Institucionais",
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "SEO",
      "UX/UI",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.title,
    description: siteConfig.description,
    publisher: {
      "@id": `${siteConfig.url}/#person`,
    },
    inLanguage: siteConfig.language,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/projects?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getWebPageSchema({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;

  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    about: {
      "@id": `${siteConfig.url}/#person`,
    },
    datePublished: siteConfig.datePublished,
    inLanguage: siteConfig.language,
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getProfessionalServiceSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#service`,
    name: `${siteConfig.author.name} - Criação de Sites e Landing Pages`,
    description: siteConfig.shortDescription,
    url: siteConfig.url,
    image: `${siteConfig.url}/profile_photo.jpeg`,
    telephone: "+5511975310001",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: "SP",
      addressCountry: siteConfig.location.countryCode,
    },
    areaServed: [
      {
        "@type": "City",
        name: siteConfig.location.city,
      },
      {
        "@type": "Country",
        name: siteConfig.location.country,
      },
    ],
    provider: {
      "@id": `${siteConfig.url}/#person`,
    },
    serviceType: [
      "Criação de Sites",
      "Criação de Landing Pages",
      "Sites Institucionais",
      "Desenvolvimento Front-End",
      "Otimização de SEO e Performance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de Desenvolvimento Web",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Criação de Landing Pages de Alta Conversão",
            description:
              "Landing pages modernas, responsivas e focadas em conversão de leads e vendas para tráfego pago e orgânico.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Desenvolvimento de Sites Institucionais",
            description:
              "Sites empresariais completos com arquitetura moderna, autoridade de marca e otimização para celular.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Otimização de Performance e SEO",
            description:
              "Auditoria e aceleração de carregamento para atingir nota máxima no Google PageSpeed e melhorar o ranqueamento orgânico.",
          },
        },
      ],
    },
    knowsLanguage: ["pt-BR", "en", "es"],
  };
}

export type FaqSchemaItem = {
  question: string;
  answer: string;
};

export const defaultFaqSchemaItems: FaqSchemaItem[] = [
  {
    question: "Quanto tempo leva para criar um site ou landing page?",
    answer:
      "Landing pages focadas em conversão costumam ser entregues entre 5 e 10 dias úteis. Sites institucionais completos levam em média de 10 a 20 dias úteis, dependendo do número de páginas e integrações.",
  },
  {
    question: "O site fica 100% meu ou preciso pagar mensalidade?",
    answer:
      "O código e o site são 100% seus, sem mensalidade obrigatória de plataforma. Você paga apenas o desenvolvimento do projeto e, se ainda não tiver, o registro anual do seu domínio próprio.",
  },
  {
    question: "O site já vem otimizado para celular e para o Google?",
    answer:
      "Sim. Todos os projetos são desenvolvidos com abordagem mobile-first, carregamento rápido para Google PageSpeed e estrutura completa de SEO técnico (meta tags, sitemap, dados estruturados e URLs limpas).",
  },
  {
    question: "Você ajuda a configurar o domínio e publicar o site no ar?",
    answer:
      "Sim. Eu cuido de toda a configuração técnica de hospedagem, domínio (.com.br ou .com), certificado SSL (HTTPS) e publicação final até o site estar no ar funcionando perfeitamente.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "Normalmente trabalhamos com 50% na aprovação da proposta para iniciar o projeto e 50% na entrega final, antes da publicação oficial. Também avaliamos parcelamento conforme o escopo.",
  },
  {
    question: "O site já vem pronto para receber campanhas de Google Ads e Meta Ads?",
    answer:
      "Sim. Estruturo a página com foco em conversão (CTAs claros para WhatsApp e formulário) e deixo o rastreamento de eventos pronto para conectar Google Analytics, Google Ads e Meta Pixel.",
  },
];

export function getFaqSchema(items: FaqSchemaItem[] = defaultFaqSchemaItems) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildSchemaGraph(schemas: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
