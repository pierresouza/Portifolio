import { StaticImageData } from "next/image";
import DescoInvest from "../../public/DescoInvest.webp";
import CapSyncLogo from "../../public/CapSync.webp";
import BiocidadeLogo from "../../public/Biocidade.webp";
import Portifolio from "../../public/portifolio.webp";
import RocketVisuals from "../../public/RocketVisuals.webp";
import CineseFilmes from "../../public/cineseFilmes.webp";
import seikopartners from "../../public/seikopartners.webp";
import powermanutencao from "../../public/powermanutencao.webp";
import levitacare from "../../public/levite.webp";
import SyncHR from "../../public/synchr.webp";
import AtelieSueliCroche from "../../public/ateliesuelicroche.webp";

interface ProjectsProps {
  repoURL?: string;
  deployURL?: string;
  name: string;
  translationKey: string;
  description?: string;
  image: StaticImageData | string;
  Techs: string[];
}

interface Projects {
  Project: ProjectsProps[];
}

export const ProjectsMock: Projects = {
  Project: [
    {
      deployURL: "https://synhc.tech/",
      image: SyncHR,
      translationKey: "synchr",
      description:
        "SyncHR é um copiloto de IA para calibração de liderança e roteiros inteligentes, permitindo gerar pautas estruturadas, simular conversas difíceis e gerenciar escalações de conflitos em conformidade com a LGPD.",
      name: "SyncHR",
      Techs: ["Next.js", "TypeScript", "Tailwind CSS", "IA"],
    },
    {
      repoURL: "https://github.com/Projeto-Integrador-BioCidade",
      deployURL: "https://main--biocidade.netlify.app/",
      image: BiocidadeLogo,
      translationKey: "biocidade",
      description:
        "Biocidade é uma plataforma de mapeamento de áreas verdes e de preservação ambiental, desenvolvida como Projeto Integrador do curso de Desenvolvimento Fullstack javascript Da Generation Brasil.",
      name: "Biocidade",
      Techs: ["React", "Node.js", "MySQL", "TypeScript"],
    },
    {
      repoURL: "https://github.com/Capivara-s-Team/CapSync-Front-End",
      deployURL: "https://capsync.netlify.app/",
      image: CapSyncLogo,
      translationKey: "capsync",
      description:
        "Capsync é uma plataforma de gerenciamento de projetos para facilitar a comunicação e organização de equipes, desenvolvida durante o Primeiro Hackathon da Comunidade Bichinhos da TI.",
      name: "CapSync",
      Techs: ["React", "Node.js", "MongoDB", "TypeScript"],
    },
    {
      repoURL: "https://github.com/pierresouza/DescoInvest-front",
      deployURL: "https://descoinvest.netlify.app/",
      image: DescoInvest,
      translationKey: "descoinvest",
      description:
        "Desco Invest é uma plataforma de investimentos que democratiza o acesso ao conhecimento sobre finanças, utilizando inteligência artificial para tornar o aprendizado mais acessível e prático.",
      name: "Desco Invest",
      Techs: ["React", "Node.js", "MongoDB", "TypeScript"],
    },
    {
      repoURL: "https://github.com/pierresouza/Portifolio",
      deployURL: "https://pierresouza.dev.br/",
      image: Portifolio,
      translationKey: "portfolio",
      description:
        "Portfólio desenvolvido com Next.js, Tailwind CSS e Typescript, com o intuito de apresentar meus projetos e habilidades como desenvolvedor Front-End.",
      name: "Portfólio",
      Techs: ["Next.js", "Tailwind CSS", "TypeScript", "Shadcn", "i18n-next"],
    },
  ],
};

export const freelanceProject: ProjectsProps[] = [
  {
    deployURL: "https://ateliesuelicroche.netlify.app/",
    image: AtelieSueliCroche,
    translationKey: "ateliesuelicroche",
    description:
      "Loja virtual completa desenvolvida para o Ateliê Sueli Crochê, especializada em tapetes artesanais, passadeiras, jogos de banheiro, mesa posta e peças sob medida, com catálogo interativo, favoritos, sacola de compras e atendimento via WhatsApp.",
    name: "Ateliê Sueli Crochê",
    Techs: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    deployURL: "http://rocketvisuals.com.br/",
    image: RocketVisuals,
    translationKey: "rocketvisuals",
    description:
      "Rocket Visuals é uma produtora de vídeos especializada em VFX e motion design, transformando ideias em experiências visuais impactantes que elevam a comunicação e geram resultados reais para marcas e empresas.",
    name: "Rocket Visuals",
    Techs: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn", "Radix UI"],
  },
  {
    deployURL: "https://www.cinesefilmes.com/",
    image: CineseFilmes,
    translationKey: "cinesefilmes",
    description:
      "Site institucional desenvolvido para a Cinese Filmes, uma produtora de conteúdo audiovisual focada em histórias, campanhas e experiências visuais.",
    name: "Cinese Filmes",
    Techs: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    deployURL: "https://seikopartners.com.br/",
    image: seikopartners,
    translationKey: "seikopartners",
    description:
      "Site institucional desenvolvido para a Seiko Partners, uma empresa de consultoria empresarial focada em soluções inovadoras para seus clientes.",
    name: "Seiko Partners",
    Techs: ["11ty", "Nunjucks", "CSS", "JavaScript"],
  },
  {
    deployURL: "https://powermanutencao.com.br/",
    image: powermanutencao,
    translationKey: "powermanutencao",
    description:
      "Site institucional desenvolvido para a Power Manutenção, empresa especializada em manutenção automotiva, oferecendo serviços de reprogramação eletrônica (Remap), mecânica de caminhões e agrícola, retífica de motores e ar condicionado.",
    name: "Power Manutenção",
    Techs: ["HTML", "CSS", "JavaScript", "WordPress"],
  },
  {
    deployURL: "https://levitacare.com.br/",
    image: levitacare,
    translationKey: "levitacare",
    description:
      "Site institucional desenvolvido para a Levita Care, uma empresa de serviços de saúde e bem-estar.",
    name: "Levita Care",
    Techs: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn", "Radix UI"],
  },
];
