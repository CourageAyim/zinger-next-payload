import software from "@/assets/service-software.jpg";
import devops from "@/assets/service-devops.jpg";
import cloud from "@/assets/service-cloud.jpg";
import digital from "@/assets/service-digital.jpg";

export interface ServiceContent {
  tagline: { en: string; fr: string };
  overview: { en: string; fr: string };
  whatYouGet: { en: string[]; fr: string[] };
  process: {
    title: { en: string; fr: string };
    desc: { en: string; fr: string };
  }[];
  techStack?: string[];
  faqs: {
    q: { en: string; fr: string };
    a: { en: string; fr: string };
  }[];
}

import type { StaticImageData } from "next/image";

export interface Service {
  slug: string;
  img: string | StaticImageData;
  titleKey: string;
  descKey: string;
  benefits: string[];
  content: ServiceContent;
}

export const SERVICES: Service[] = [
  {
    slug: "custom-software-development",
    img: software,
    titleKey: "svc.software.title",
    descKey: "svc.software.desc",
    benefits: ["svc.software.b1", "svc.software.b2", "svc.software.b3", "svc.software.b4"],
    content: {
      tagline: {
        en: "Production-grade web and mobile applications, engineered to last.",
        fr: "Des applications web et mobiles de qualité production, conçues pour durer.",
      },
      overview: {
        en: "We design, build, and ship custom software for teams that need more than a template. From early MVPs to complex enterprise platforms, our senior engineers deliver maintainable codebases your team will love working with for years.",
        fr: "Nous concevons et livrons des logiciels sur mesure pour les équipes qui ont dépassé les solutions toutes faites. Du MVP initial aux plateformes d'entreprise complexes, nos ingénieurs seniors livrent des bases de code maintenables avec lesquelles votre équipe aimera travailler pendant des années.",
      },
      whatYouGet: {
        en: [
          "Web applications built with React, Next.js, or Vue",
          "Cross-platform mobile apps (React Native, Swift, Kotlin)",
          "Robust backend APIs in Node, Python, or Go",
          "Comprehensive automated test coverage",
          "Clear documentation and clean handover",
          "CI/CD pipelines and production-ready deployment",
        ],
        fr: [
          "Applications web avec React, Next.js ou Vue",
          "Applications mobiles cross-plateformes (React Native, Swift, Kotlin)",
          "APIs backend robustes en Node, Python ou Go",
          "Couverture complète de tests automatisés",
          "Documentation claire et passation propre",
          "Pipelines CI/CD et déploiement prêt pour la production",
        ],
      },
      process: [
        {
          title: { en: "Discovery", fr: "Découverte" },
          desc: {
            en: "We start with the problem, your users, and the metrics that matter — not the tech.",
            fr: "Nous commençons par le problème, vos utilisateurs et les indicateurs clés — pas par la technologie.",
          },
        },
        {
          title: { en: "Design & architecture", fr: "Conception & architecture" },
          desc: {
            en: "UX, system design, and a clear roadmap with milestones and risks called out.",
            fr: "UX, architecture système et feuille de route claire avec jalons et risques identifiés.",
          },
        },
        {
          title: { en: "Build in sprints", fr: "Construction en sprints" },
          desc: {
            en: "Weekly demos, peer-reviewed code, automated tests. No big-bang surprises.",
            fr: "Démos hebdomadaires, revues par les pairs, tests automatisés. Aucune surprise de dernière minute.",
          },
        },
        {
          title: { en: "Launch & support", fr: "Lancement & support" },
          desc: {
            en: "We ship, monitor, and stay close — iterating with you post-launch.",
            fr: "Nous livrons, supervisons et restons proches — en itérant avec vous après le lancement.",
          },
        },
      ],
      techStack: ["React", "Next.js", "Node.js", "Python", "Go", "PostgreSQL", "TypeScript"],
      faqs: [
        {
          q: { en: "Can you start from an existing codebase?", fr: "Pouvez-vous reprendre une base de code existante ?" },
          a: {
            en: "Yes. We routinely audit, refactor, and extend existing systems — including ones with limited documentation.",
            fr: "Oui. Nous auditons, refactorons et étendons régulièrement des systèmes existants — y compris ceux peu documentés.",
          },
        },
        {
          q: { en: "How long does an MVP usually take?", fr: "Combien de temps prend un MVP en général ?" },
          a: {
            en: "Most production-ready MVPs ship in 8 to 14 weeks, depending on scope and integrations.",
            fr: "La plupart des MVP prêts pour la production sont livrés en 8 à 14 semaines, selon le périmètre et les intégrations.",
          },
        },
      ],
    },
  },
  {
    slug: "devops-automation",
    img: devops,
    titleKey: "svc.devops.title",
    descKey: "svc.devops.desc",
    benefits: ["svc.devops.b1", "svc.devops.b2", "svc.devops.b3", "svc.devops.b4"],
    content: {
      tagline: {
        en: "Ship safely, multiple times a day — without late-night rollbacks.",
        fr: "Livrez en toute sécurité, plusieurs fois par jour — sans rollbacks tardifs.",
      },
      overview: {
        en: "We replace manual, fragile deployments with automated pipelines that give your engineers their evenings back. From CI/CD to Kubernetes to observability, we set up the delivery infrastructure top-tier teams rely on.",
        fr: "Nous remplaçons les déploiements manuels et fragiles par des pipelines automatisés qui rendent leurs soirées à vos ingénieurs. Du CI/CD à Kubernetes en passant par l'observabilité, nous mettons en place l'infrastructure de livraison sur laquelle s'appuient les meilleures équipes.",
      },
      whatYouGet: {
        en: [
          "Automated CI/CD pipelines (GitHub Actions, GitLab, CircleCI)",
          "Containerization with Docker and Kubernetes",
          "Infrastructure-as-Code with Terraform or Pulumi",
          "Monitoring, alerting, and on-call setup",
          "Blue/green and progressive deployment strategies",
          "Secrets management and supply-chain security",
        ],
        fr: [
          "Pipelines CI/CD automatisés (GitHub Actions, GitLab, CircleCI)",
          "Conteneurisation avec Docker et Kubernetes",
          "Infrastructure-as-Code avec Terraform ou Pulumi",
          "Supervision, alertes et mise en place de l'astreinte",
          "Stratégies de déploiement blue/green et progressives",
          "Gestion des secrets et sécurité de la chaîne d'approvisionnement",
        ],
      },
      process: [
        {
          title: { en: "Audit", fr: "Audit" },
          desc: {
            en: "We map your current pipeline, infra, and pain points — then prioritize the highest-impact fixes.",
            fr: "Nous cartographions votre pipeline actuel, votre infra et vos points de blocage — puis priorisons les correctifs à plus fort impact.",
          },
        },
        {
          title: { en: "Foundation", fr: "Fondations" },
          desc: {
            en: "Pipelines, IaC, and environments rebuilt for repeatability and safety.",
            fr: "Pipelines, IaC et environnements reconstruits pour la répétabilité et la sécurité.",
          },
        },
        {
          title: { en: "Automation", fr: "Automatisation" },
          desc: {
            en: "We automate releases, tests, and rollbacks so your team can ship without fear.",
            fr: "Nous automatisons les releases, les tests et les rollbacks pour que votre équipe livre sans crainte.",
          },
        },
        {
          title: { en: "Enablement", fr: "Autonomisation" },
          desc: {
            en: "We train your team and document everything — so the system keeps working when we leave.",
            fr: "Nous formons votre équipe et documentons tout — pour que le système continue de fonctionner après notre départ.",
          },
        },
      ],
      techStack: ["Docker", "Kubernetes", "Terraform", "GitHub Actions", "AWS", "GCP", "Datadog"],
      faqs: [
        {
          q: { en: "Do you support hybrid or on-prem setups?", fr: "Supportez-vous les setups hybrides ou on-prem ?" },
          a: {
            en: "Yes. We've built pipelines and platforms for fully cloud, hybrid, and air-gapped environments.",
            fr: "Oui. Nous avons construit des pipelines et plateformes pour des environnements 100% cloud, hybrides et air-gapped.",
          },
        },
        {
          q: { en: "Can you help reduce our cloud bill?", fr: "Pouvez-vous aider à réduire notre facture cloud ?" },
          a: {
            en: "FinOps is part of every engagement. Most clients see 20–40% savings within the first quarter.",
            fr: "Le FinOps fait partie de chaque mission. La plupart des clients constatent 20 à 40 % d'économies dès le premier trimestre.",
          },
        },
      ],
    },
  },
  {
    slug: "software-testing-qa",
    img: digital,
    titleKey: "svc.qa.title",
    descKey: "svc.qa.desc",
    benefits: ["svc.qa.b1", "svc.qa.b2", "svc.qa.b3", "svc.qa.b4"],
    content: {
      tagline: {
        en: "Catch issues before your users do — without slowing your team down.",
        fr: "Détectez les anomalies avant vos utilisateurs — sans ralentir votre équipe.",
      },
      overview: {
        en: "We design pragmatic test strategies that mix automation, manual exploration, and quality dashboards. The goal: confident releases, fewer regressions, and a team that ships faster because they trust the safety net.",
        fr: "Nous concevons des stratégies de test pragmatiques mêlant automatisation, exploration manuelle et tableaux de bord qualité. L'objectif : des releases confiantes, moins de régressions et une équipe qui livre plus vite parce qu'elle a confiance dans le filet de sécurité.",
      },
      whatYouGet: {
        en: [
          "Test strategy tailored to your product and risks",
          "End-to-end automation (Playwright, Cypress)",
          "API and contract testing",
          "Performance and load testing",
          "Manual and exploratory QA cycles",
          "Quality dashboards and release gates",
        ],
        fr: [
          "Stratégie de test adaptée à votre produit et aux risques",
          "Automatisation end-to-end (Playwright, Cypress)",
          "Tests d'API et de contrats",
          "Tests de performance et de charge",
          "Cycles de QA manuelle et exploratoire",
          "Tableaux de bord qualité et portes de release",
        ],
      },
      process: [
        {
          title: { en: "Risk mapping", fr: "Cartographie des risques" },
          desc: {
            en: "We identify the user journeys and integrations where failure hurts most.",
            fr: "Nous identifions les parcours utilisateurs et intégrations où l'échec coûte le plus.",
          },
        },
        {
          title: { en: "Framework setup", fr: "Mise en place du framework" },
          desc: {
            en: "We pick and install the right tools — fast to write, fast to run, easy to maintain.",
            fr: "Nous choisissons et installons les bons outils — rapides à écrire, rapides à exécuter, faciles à maintenir.",
          },
        },
        {
          title: { en: "Coverage build-up", fr: "Montée en couverture" },
          desc: {
            en: "We grow coverage where it matters most and wire it into your CI pipeline.",
            fr: "Nous augmentons la couverture là où elle compte le plus et l'intégrons à votre pipeline CI.",
          },
        },
        {
          title: { en: "Continuous quality", fr: "Qualité continue" },
          desc: {
            en: "Dashboards, release gates, and a feedback loop that keeps quality climbing.",
            fr: "Tableaux de bord, portes de release et boucle de feedback qui font grimper la qualité en continu.",
          },
        },
      ],
      techStack: ["Playwright", "Cypress", "Jest", "k6", "Postman", "Allure"],
      faqs: [
        {
          q: { en: "Will adding tests slow down our releases?", fr: "Ajouter des tests va-t-il ralentir nos releases ?" },
          a: {
            en: "Quite the opposite. Teams that trust their tests merge and release faster, with fewer hotfixes.",
            fr: "Bien au contraire. Les équipes qui font confiance à leurs tests fusionnent et livrent plus vite, avec moins de correctifs urgents.",
          },
        },
        {
          q: { en: "Do you do manual QA only?", fr: "Faites-vous uniquement de la QA manuelle ?" },
          a: {
            en: "We can — but most engagements blend automation with targeted manual cycles for the best ROI.",
            fr: "Nous pouvons — mais la plupart des missions combinent automatisation et cycles manuels ciblés pour le meilleur ROI.",
          },
        },
      ],
    },
  },
  {
    slug: "cloud-infrastructure",
    img: cloud,
    titleKey: "svc.cloud.title",
    descKey: "svc.cloud.desc",
    benefits: ["svc.cloud.b1", "svc.cloud.b2", "svc.cloud.b3", "svc.cloud.b4"],
    content: {
      tagline: {
        en: "Architect, migrate, and run on AWS, GCP, or Azure — with cost and security dialed in.",
        fr: "Architecturez, migrez et opérez sur AWS, GCP ou Azure — avec coût et sécurité maîtrisés.",
      },
      overview: {
        en: "We build cloud foundations that scale with you, not against you. Whether you're moving off legacy infra, hardening for compliance, or trying to tame a runaway cloud bill — we've done it before, and we'll bring a clear plan.",
        fr: "Nous bâtissons des fondations cloud qui évoluent avec vous, pas contre vous. Migration depuis une infra legacy, durcissement pour la conformité ou maîtrise d'une facture cloud incontrôlée — nous l'avons déjà fait et apporterons un plan clair.",
      },
      whatYouGet: {
        en: [
          "Cloud architecture and migration plans",
          "Multi-region, high-availability designs",
          "Cost optimization and FinOps reviews",
          "Security hardening and compliance (SOC 2, ISO 27001, HIPAA)",
          "Disaster recovery and backup strategies",
          "Network, IAM, and zero-trust setups",
        ],
        fr: [
          "Architecture cloud et plans de migration",
          "Conceptions multi-régions à haute disponibilité",
          "Optimisation des coûts et revues FinOps",
          "Renforcement sécurité et conformité (SOC 2, ISO 27001, HIPAA)",
          "Stratégies de reprise après sinistre et de sauvegarde",
          "Setups réseau, IAM et zero-trust",
        ],
      },
      process: [
        {
          title: { en: "Assessment", fr: "Évaluation" },
          desc: {
            en: "We benchmark your current infra against cost, reliability, and security baselines.",
            fr: "Nous comparons votre infra actuelle aux référentiels de coût, fiabilité et sécurité.",
          },
        },
        {
          title: { en: "Architecture", fr: "Architecture" },
          desc: {
            en: "A target architecture documented with diagrams, decisions, and trade-offs.",
            fr: "Une architecture cible documentée avec schémas, décisions et arbitrages.",
          },
        },
        {
          title: { en: "Migration", fr: "Migration" },
          desc: {
            en: "Phased migration with rollback paths — workloads keep running throughout.",
            fr: "Migration par phases avec voies de retour arrière — les charges restent en service.",
          },
        },
        {
          title: { en: "Operate", fr: "Opérer" },
          desc: {
            en: "Monitoring, runbooks, and ongoing optimization for steady-state excellence.",
            fr: "Supervision, runbooks et optimisation continue pour une excellence en régime établi.",
          },
        },
      ],
      techStack: ["AWS", "GCP", "Azure", "Terraform", "Kubernetes", "CloudFront", "Cloudflare"],
      faqs: [
        {
          q: { en: "Are you tied to a specific cloud?", fr: "Êtes-vous liés à un cloud particulier ?" },
          a: {
            en: "No. We're certified across AWS, GCP, and Azure and recommend based on your needs, not preference.",
            fr: "Non. Nous sommes certifiés sur AWS, GCP et Azure et recommandons selon vos besoins, pas selon nos préférences.",
          },
        },
        {
          q: { en: "Can you help us pass an audit?", fr: "Pouvez-vous nous aider à passer un audit ?" },
          a: {
            en: "Yes — we've supported SOC 2, ISO 27001, and HIPAA audits, from gap analysis to remediation.",
            fr: "Oui — nous avons accompagné des audits SOC 2, ISO 27001 et HIPAA, de l'analyse d'écart à la remédiation.",
          },
        },
      ],
    },
  },
  {
    slug: "digital-solutions-analytics",
    img: digital,
    titleKey: "svc.digital.title",
    descKey: "svc.digital.desc",
    benefits: ["svc.digital.b1", "svc.digital.b2", "svc.digital.b3", "svc.digital.b4"],
    content: {
      tagline: {
        en: "Turn data into decisions and workflows into competitive advantage.",
        fr: "Transformez la donnée en décisions et les processus en avantage concurrentiel.",
      },
      overview: {
        en: "We build the internal tools, dashboards, and integrations that quietly power great companies. The goal isn't a flashy demo — it's a system your team actually uses every day to move faster and make better decisions.",
        fr: "Nous construisons les outils internes, tableaux de bord et intégrations qui font tourner discrètement les grandes entreprises. L'objectif n'est pas une démo tape-à-l'œil — c'est un système que votre équipe utilise vraiment chaque jour pour aller plus vite et mieux décider.",
      },
      whatYouGet: {
        en: [
          "Custom dashboards and admin panels",
          "Third-party integrations and API gateways",
          "ETL pipelines and data warehousing",
          "Workflow automation and internal tooling",
          "Analytics and visualization layers",
          "Reporting and KPI tracking systems",
        ],
        fr: [
          "Tableaux de bord et back-offices sur mesure",
          "Intégrations tierces et passerelles d'API",
          "Pipelines ETL et entrepôts de données",
          "Automatisation des processus et outils internes",
          "Couches d'analytique et de visualisation",
          "Systèmes de reporting et de suivi des KPI",
        ],
      },
      process: [
        {
          title: { en: "Workflow mapping", fr: "Cartographie des processus" },
          desc: {
            en: "We sit with the people doing the work and map what really happens.",
            fr: "Nous nous installons avec les personnes qui font le travail et cartographions ce qui se passe vraiment.",
          },
        },
        {
          title: { en: "Data foundation", fr: "Fondation de données" },
          desc: {
            en: "Sources connected, models defined, quality measured.",
            fr: "Sources connectées, modèles définis, qualité mesurée.",
          },
        },
        {
          title: { en: "Tooling", fr: "Outillage" },
          desc: {
            en: "Dashboards, automations, and interfaces shipped iteratively with the people who use them.",
            fr: "Tableaux de bord, automatisations et interfaces livrés itérativement avec ceux qui les utilisent.",
          },
        },
        {
          title: { en: "Adoption", fr: "Adoption" },
          desc: {
            en: "Training, docs, and feedback loops that ensure the system actually gets used.",
            fr: "Formation, documentation et boucles de feedback pour garantir une utilisation réelle.",
          },
        },
      ],
      techStack: ["React", "Next.js", "PostgreSQL", "BigQuery", "dbt", "Metabase", "Zapier"],
      faqs: [
        {
          q: { en: "Can you integrate with our existing tools?", fr: "Pouvez-vous vous intégrer à nos outils actuels ?" },
          a: {
            en: "Yes. We've integrated with HubSpot, Salesforce, SAP, NetSuite, and dozens of niche tools.",
            fr: "Oui. Nous avons intégré HubSpot, Salesforce, SAP, NetSuite et des dizaines d'outils de niche.",
          },
        },
        {
          q: { en: "Do you build BI dashboards or custom apps?", fr: "Construisez-vous des tableaux BI ou des apps sur mesure ?" },
          a: {
            en: "Both. We pick the lighter option when it fits, and build custom only where it adds real value.",
            fr: "Les deux. Nous choisissons l'option la plus légère quand elle convient, et ne construisons sur mesure que là où la valeur ajoutée est réelle.",
          },
        },
      ],
    },
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
