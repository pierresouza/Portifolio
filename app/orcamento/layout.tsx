import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  buildSchemaGraph,
  defaultFaqSchemaItems,
  getBreadcrumbSchema,
  getFaqSchema,
  getWebPageSchema,
} from "@/lib/seo/json-ld";

const title = "Orçamento de Criação de Sites e Landing Pages Profissionais";
const description =
  "Solicite seu orçamento sem compromisso para criação de sites profissionais e landing pages de alta conversão em São Paulo e todo o Brasil. Sites rápidos, mobile-first e prontos para o Google.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/orcamento",
  keywords: [
    "orçamento criação de sites",
    "orçamento landing page",
    "quanto custa criar um site",
    "contratar criador de sites",
    "criação de site profissional preço",
  ],
});

const orcamentoSchema = buildSchemaGraph([
  getWebPageSchema({
    path: "/orcamento",
    title,
    description,
  }),
  getBreadcrumbSchema([
    { name: "Início", path: "/" },
    { name: "Orçamento", path: "/orcamento" },
  ]),
  getFaqSchema(defaultFaqSchemaItems),
]);

export default function OrcamentoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={orcamentoSchema} />
      {children}
    </>
  );
}
