interface Job {
  id: string;
  translationKey: string;
  Company: string;
  Role: string;
  Period: string;
  Description: string;
  Description2?: string;
  Technologies: string[];
  type?: "corporate" | "freelance_startup";
}

interface Experience {
  Job: Job[];
}

export const ExperienceMock: Experience = {
  Job: [
    {
      id: "0",
      translationKey: "job0",
      type: "corporate",
      Company: "Secretaria Municipal de Urbanismo e Licenciamento (SMUL)",
      Role: "Estagiário de desenvolvimento fullstack",
      Period: "02/2026 - Presente",
      Description:
        "Atuo como Desenvolvedor na SMUL, focando na criação de aplicações web escaláveis para a automação de processos internos. Trabalho em ambiente ágil no ecossistema Next.js, TypeScript, Node.js e Prisma com NestJS.",
      Description2:
        "Digitalização de Sistemas (Subvenção 2026 e sistema-caf); Criação do Design System da SMUL e biblioteca de componentes (React, Next.js, Storybook e shadcn/ui); Desenvolvimento da nova Intranet e repaginação do portal da CIPA; Arquitetura CMS reutilizável com Payload CMS e Next.js.",
      Technologies: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Prisma",
        "NestJS",
        "Storybook",
        "shadcn/ui",
        "Payload CMS",
        "React",
      ],
    },
    {
      id: "1",
      translationKey: "job1",
      type: "freelance_startup",
      Company: "Billink AI",
      Role: "Desenvolvedor Full Stack",
      Period: "02/2026 - Presente",
      Description:
        "Desenvolvimento de um SaaS de FinOps para auditoria e gestão de custos de infraestrutura de IA e cloud voltado para startups.",
      Description2:
        "Painéis interativos de FinOps para análise de economia potencial e tendências de custo; Design System próprio e interfaces responsivas com Next.js, TypeScript e Tailwind CSS; Integração com Supabase (autenticação, PostgreSQL e armazenamento seguro de CSV/PDFs); Fluxo de upload e acompanhamento em tempo real do pipeline de agentes de IA e controle de planos com billing recorrente.",
      Technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "PostgreSQL",
        "Stripe API",
        "AbacatePay",
      ],
    },
    {
      id: "2",
      translationKey: "job2",
      type: "corporate",
      Company: "Baloon Consultoria de Marketing",
      Role: "Desenvolvedor Web Jr.",
      Period: "01/2026 - Presente",
      Description:
        "Atuação no desenvolvimento de landing pages modernas, responsivas e focadas em performance e conversão para clientes da consultoria.",
      Description2:
        "Desenvolvimento de interfaces responsivas e escaláveis utilizando Next.js, Tailwind CSS, shadcn/ui e Animate on Scroll (AOS); Otimização de usabilidade, carregamento e performance web (Core Web Vitals); Condução de processos de build, deploy contínuo e CI/CD; Reestruturação de projetos existentes com foco em organização de código, manutenibilidade e experiência do usuário.",
      Technologies: [
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Animate on Scroll",
        "Git",
        "GitHub",
      ],
    },
    {
      id: "3",
      translationKey: "job3",
      type: "corporate",
      Company: "Baloon Consultoria de Marketing",
      Role: "Desenvolvedor WordPress",
      Period: "11/2025 - 12/2025",
      Description:
        "Criação e manutenção de sites sob medida para clientes da consultoria utilizando WordPress, temas personalizados e plugins.",
      Description2:
        "Implementação de layouts responsivos e funcionalidades customizadas com WordPress, Elementor, PHP, HTML, CSS e JavaScript; Otimização de desempenho e melhoria da experiência de navegação em desktop e mobile; Colaboração direta com designers e outros desenvolvedores para entregas dentro do prazo e padrão de qualidade.",
      Technologies: [
        "WordPress",
        "Elementor",
        "PHP",
        "HTML",
        "CSS",
        "JavaScript",
        "Git",
        "GitHub",
      ],
    },
    {
      id: "4",
      translationKey: "job4",
      type: "corporate",
      Company: "Zanthus - Tecnologia de Resultados",
      Role: "Estagiário de desenvolvimento",
      Period: "11/2024 - 08/2025",
      Description:
        "Atuação no desenvolvimento e evolução de interfaces responsivas com foco em usabilidade e padronização de componentes.",
      Description2:
        "Criação de componentes reutilizáveis e acessíveis em React.js e CSS; Manutenção e documentação de componentes no Storybook; Versionamento e colaboração em equipe com GitLab e fluxo ágil Kanban no Jira.",
      Technologies: [
        "React.js",
        "CSS",
        "Storybook",
        "GitLab",
        "Jira",
      ],
    },
    {
      id: "5",
      translationKey: "job5",
      type: "freelance_startup",
      Company: "Selo ESG Pro Brasil",
      Role: "Desenvolvedor web front end",
      Period: "08/2024 - 08/2024",
      Description:
        "Desenvolvimento front-end com Next.js, React, Tailwind CSS e Material UI, seguindo o design system definido pela equipe de design.",
      Description2:
        "Implementação de interfaces responsivas e componentes tipados; Gerenciamento de estado com React Hooks e integração com APIs via Axios.",
      Technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Material UI",
        "React Hooks",
        "Axios",
        "TypeScript",
      ],
    },
    {
      id: "6",
      translationKey: "job6",
      type: "corporate",
      Company: "PicPay",
      Role: "Desenvolvedor web front end - PicPay Invest",
      Period: "04/2023 - 12/2023",
      Description:
        "Desenvolvimento front-end na plataforma PicPay Invest, focado em interfaces financeiras responsivas alinhadas às diretrizes do time de design.",
      Description2:
        "Construção de interfaces com React, React Router, Styled Components, Less e gerenciamento de estado com React Hooks; Implementação e execução de testes automatizados com Cypress e apoio na introdução de testes front-end com Ruby e Capybara.",
      Technologies: [
        "React",
        "React Router Dom",
        "Styled Components",
        "Less",
        "Cypress",
        "Ruby",
        "Capybara",
      ],
    },
    {
      id: "7",
      translationKey: "job7",
      type: "corporate",
      Company: "LionX",
      Role: "Assistente de analista de sistemas",
      Period: "03/2022 - 04/2023",
      Description:
        "Desenvolvimento de componentes, diagramação de telas e criação/validação de templates de e-mail marketing com foco em compatibilidade entre plataformas e fidelidade ao design.",
      Description2:
        "Validação de templates multiplataforma garantindo consistência visual, responsividade e aderência às diretrizes de design.",
      Technologies: [
        "React.js",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "Sass",
        "Less",
      ],
    },
  ],
};
