import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";

export interface ProjectMetric {
  value: string;
  label: { en: string; fr: string };
}

export interface ProjectContent {
  client: { en: string; fr: string };
  industry: { en: string; fr: string };
  duration: { en: string; fr: string };
  cost?: { en: string; fr: string };
  services: { en: string[]; fr: string[] };
  overview: { en: string; fr: string };
  challenge: { en: string; fr: string };
  solution: { en: string; fr: string };
  results: { en: string[]; fr: string[] };
  testimonial?: {
    quote: { en: string; fr: string };
    author: string;
    role: { en: string; fr: string };
  };
  metrics: ProjectMetric[];
}

import type { StaticImageData } from "next/image";

export interface Project {
  slug: string;
  img: string | StaticImageData;
  title: string;
  category: "Fintech" | "Healthcare" | "E-commerce" | "SaaS";
  tags: string[];
  techStack: string[];
  /** Slugs of services this project showcases */
  serviceSlugs: string[];
  tagline: { en: string; fr: string };
  /** One-line summaries used on listing cards */
  summary: {
    challenge: { en: string; fr: string };
    solution: { en: string; fr: string };
    impact: { en: string; fr: string };
  };
  content: ProjectContent;
}

export const PROJECTS: Project[] = [
  {
    slug: "nova-finance-dashboard",
    img: p1,
    title: "Nova Finance Dashboard",
    category: "Fintech",
    tags: ["SaaS", "React", "AWS"],
    techStack: ["React", "Node.js", "AWS", "PostgreSQL", "Terraform"],
    serviceSlugs: ["custom-software-development", "devops-automation", "cloud-infrastructure"],
    tagline: {
      en: "A real-time analytics platform for a growing fintech.",
      fr: "Une plateforme d'analyse en temps réel pour une fintech en croissance.",
    },
    summary: {
      challenge: {
        en: "Monthly releases, manual deploys, and reporting tools that couldn't keep up with the data.",
        fr: "Des releases mensuelles, des déploiements manuels et des outils de reporting dépassés.",
      },
      solution: {
        en: "Streaming React front-end, containerized AWS services, and a hardened CI/CD pipeline.",
        fr: "Front-end React en streaming, services AWS conteneurisés et pipeline CI/CD durci.",
      },
      impact: {
        en: "30× faster releases, 60% fewer incidents, 99.99% uptime.",
        fr: "Releases 30× plus rapides, 60% d'incidents en moins, 99,99% de disponibilité.",
      },
    },
    content: {
      client: { en: "Nova Finance", fr: "Nova Finance" },
      industry: { en: "Fintech", fr: "Fintech" },
      duration: { en: "6 months", fr: "6 mois" },
      cost: { en: "$120k – $160k", fr: "120 k$ – 160 k$" },
      services: {
        en: ["Product engineering", "DevOps & CI/CD", "Cloud architecture"],
        fr: ["Ingénierie produit", "DevOps & CI/CD", "Architecture cloud"],
      },
      overview: {
        en: "Nova Finance needed a unified dashboard to surface portfolio performance, risk signals, and transaction activity across multiple data sources — without slowing down their roadmap.",
        fr: "Nova Finance avait besoin d'un tableau de bord unifié pour visualiser la performance du portefeuille, les signaux de risque et l'activité transactionnelle — sans ralentir sa feuille de route.",
      },
      challenge: {
        en: "The legacy reporting tools couldn't keep up with the volume of data and required manual exports. Releases happened once a month, and the team was spending more time fighting infrastructure than shipping features.",
        fr: "Les outils de reporting hérités ne suivaient plus le volume de données et exigeaient des exports manuels. Les releases avaient lieu une fois par mois et l'équipe passait plus de temps à gérer l'infrastructure qu'à livrer des fonctionnalités.",
      },
      solution: {
        en: "We rebuilt the front-end on React with a streaming data layer, containerized services on AWS, and shipped a hardened CI/CD pipeline with automated testing and progressive rollouts.",
        fr: "Nous avons reconstruit le front-end en React avec une couche de données en streaming, conteneurisé les services sur AWS et livré un pipeline CI/CD avec tests automatisés et déploiements progressifs.",
      },
      results: {
        en: [
          "Releases moved from monthly to daily",
          "Production incidents dropped by 60%",
          "Time-to-insight reduced from hours to seconds",
        ],
        fr: [
          "Passage de releases mensuelles à quotidiennes",
          "Incidents en production réduits de 60%",
          "Délai d'analyse passé de plusieurs heures à quelques secondes",
        ],
      },
      testimonial: {
        quote: {
          en: "Zinger Systems transformed the way we ship. Our engineers finally have time to build instead of firefight.",
          fr: "Zinger Systems a transformé notre manière de livrer. Nos ingénieurs ont enfin le temps de construire plutôt que d'éteindre des feux.",
        },
        author: "Marc Lefèvre",
        role: { en: "VP Engineering, Nova Finance", fr: "VP Ingénierie, Nova Finance" },
      },
      metrics: [
        { value: "30×", label: { en: "Faster releases", fr: "Releases plus rapides" } },
        { value: "60%", label: { en: "Fewer incidents", fr: "Moins d'incidents" } },
        { value: "99.99%", label: { en: "Uptime", fr: "Disponibilité" } },
      ],
    },
  },
  {
    slug: "meditrack-patient-portal",
    img: p2,
    title: "MediTrack Patient Portal",
    category: "Healthcare",
    tags: ["Mobile", "HIPAA"],
    techStack: ["React Native", "Node.js", "PostgreSQL", "AWS", "FHIR"],
    serviceSlugs: ["custom-software-development", "cloud-infrastructure", "software-testing-qa"],
    tagline: {
      en: "A HIPAA-compliant mobile portal connecting patients and care teams.",
      fr: "Un portail mobile conforme HIPAA reliant patients et équipes soignantes.",
    },
    summary: {
      challenge: {
        en: "Patient data scattered across three legacy systems with no mobile experience.",
        fr: "Données patients réparties sur trois systèmes hérités, sans expérience mobile.",
      },
      solution: {
        en: "Cross-platform mobile app, integration layer, and HIPAA-aligned security baseline.",
        fr: "App mobile multi-plateformes, couche d'intégration et base de sécurité conforme HIPAA.",
      },
      impact: {
        en: "180k patients onboarded, support tickets down 45%, full HIPAA compliance.",
        fr: "180k patients embarqués, tickets en baisse de 45%, conformité HIPAA complète.",
      },
    },
    content: {
      client: { en: "MediTrack Health", fr: "MediTrack Health" },
      industry: { en: "Healthcare", fr: "Santé" },
      duration: { en: "8 months", fr: "8 mois" },
      cost: { en: "$180k – $220k", fr: "180 k$ – 220 k$" },
      services: {
        en: ["Mobile development", "Secure cloud", "Compliance engineering"],
        fr: ["Développement mobile", "Cloud sécurisé", "Ingénierie de conformité"],
      },
      overview: {
        en: "MediTrack wanted to give patients a single place to view results, message clinicians, and manage appointments — while meeting strict HIPAA requirements.",
        fr: "MediTrack souhaitait offrir aux patients un point d'accès unique pour consulter leurs résultats, échanger avec les cliniciens et gérer leurs rendez-vous — tout en respectant les exigences HIPAA.",
      },
      challenge: {
        en: "Patient data was spread across three legacy systems with inconsistent APIs and no mobile experience. Any new feature required months of compliance review.",
        fr: "Les données patient étaient réparties sur trois systèmes hérités aux API incohérentes, sans expérience mobile. Chaque nouvelle fonctionnalité demandait des mois de revue de conformité.",
      },
      solution: {
        en: "We delivered a cross-platform mobile app, an integration layer that normalized the legacy data, and a security baseline reviewed alongside the client's compliance team from day one.",
        fr: "Nous avons livré une application mobile multi-plateforme, une couche d'intégration normalisant les données héritées et une base de sécurité validée avec l'équipe conformité dès le premier jour.",
      },
      results: {
        en: [
          "180k patients onboarded in the first quarter",
          "Support tickets reduced by 45%",
          "Full HIPAA compliance with audit trail",
        ],
        fr: [
          "180k patients embarqués au premier trimestre",
          "Tickets support réduits de 45%",
          "Conformité HIPAA complète avec journal d'audit",
        ],
      },
      testimonial: {
        quote: {
          en: "The team felt like an extension of ours. They understood healthcare constraints and still moved fast.",
          fr: "L'équipe a fonctionné comme une extension de la nôtre. Elle a compris les contraintes du secteur et a su avancer vite.",
        },
        author: "Dr. Aïcha Bensalem",
        role: { en: "Chief Medical Officer, MediTrack", fr: "Directrice médicale, MediTrack" },
      },
      metrics: [
        { value: "180k", label: { en: "Patients onboarded", fr: "Patients embarqués" } },
        { value: "45%", label: { en: "Fewer support tickets", fr: "Moins de tickets support" } },
        { value: "100%", label: { en: "HIPAA coverage", fr: "Couverture HIPAA" } },
      ],
    },
  },
  {
    slug: "loop-commerce-storefront",
    img: p3,
    title: "Loop Commerce Storefront",
    category: "E-commerce",
    tags: ["Web", "Next.js"],
    techStack: ["Next.js", "TypeScript", "GraphQL", "Cloudflare", "Vercel"],
    serviceSlugs: ["custom-software-development", "cloud-infrastructure"],
    tagline: {
      en: "A high-performance storefront rebuilt for global growth.",
      fr: "Une boutique haute performance reconstruite pour une croissance mondiale.",
    },
    summary: {
      challenge: {
        en: "Slow monolithic storefront blocking conversion and global expansion.",
        fr: "Boutique monolithique lente bloquant conversion et expansion internationale.",
      },
      solution: {
        en: "Headless Next.js storefront with edge-cached catalog and easy localization.",
        fr: "Boutique headless Next.js avec catalogue edge-cached et localisation facilitée.",
      },
      impact: {
        en: "+28% conversion, page loads under 1.2s, three new regions launched in a quarter.",
        fr: "+28% de conversion, chargement <1,2s, trois régions lancées en un trimestre.",
      },
    },
    content: {
      client: { en: "Loop Commerce", fr: "Loop Commerce" },
      industry: { en: "E-commerce", fr: "E-commerce" },
      duration: { en: "5 months", fr: "5 mois" },
      cost: { en: "$95k – $130k", fr: "95 k$ – 130 k$" },
      services: {
        en: ["Web engineering", "Performance", "Headless commerce"],
        fr: ["Ingénierie web", "Performance", "Commerce headless"],
      },
      overview: {
        en: "Loop's monolithic storefront was slowing down conversion and blocking expansion to new regions. They needed a modern, fast, and easy-to-localize stack.",
        fr: "La boutique monolithique de Loop ralentissait la conversion et bloquait l'expansion vers de nouvelles régions. Ils avaient besoin d'une stack moderne, rapide et facile à localiser.",
      },
      challenge: {
        en: "Page loads averaged over 5 seconds on mobile, SEO performance was declining, and rolling out a new locale took the team several weeks.",
        fr: "Les pages se chargeaient en plus de 5 secondes sur mobile, le SEO se dégradait et chaque nouvelle langue prenait des semaines à déployer.",
      },
      solution: {
        en: "We rebuilt the storefront on Next.js with a headless commerce backend, edge-cached the catalog, and introduced a content model that lets the marketing team launch a new locale in days.",
        fr: "Nous avons reconstruit la boutique sur Next.js avec un backend commerce headless, mis en cache le catalogue à l'edge et introduit un modèle de contenu permettant de lancer une langue en quelques jours.",
      },
      results: {
        en: [
          "Conversion rate increased by 28%",
          "Average page load under 1.2 seconds",
          "Three new regions launched in one quarter",
        ],
        fr: [
          "Taux de conversion en hausse de 28%",
          "Temps de chargement moyen sous 1,2 seconde",
          "Trois nouvelles régions lancées en un trimestre",
        ],
      },
      testimonial: {
        quote: {
          en: "Our marketing team finally moves at their own pace. The platform stopped being the bottleneck.",
          fr: "Notre équipe marketing avance enfin à son rythme. La plateforme n'est plus le goulot d'étranglement.",
        },
        author: "Sara Ouellet",
        role: { en: "Head of Digital, Loop Commerce", fr: "Directrice digital, Loop Commerce" },
      },
      metrics: [
        { value: "+28%", label: { en: "Conversion uplift", fr: "Hausse de conversion" } },
        { value: "1.2s", label: { en: "Avg page load", fr: "Chargement moyen" } },
        { value: "3", label: { en: "New regions", fr: "Nouvelles régions" } },
      ],
    },
  },
  {
    slug: "paystream-payment-rail",
    img: p1,
    title: "PayStream Payment Rail",
    category: "Fintech",
    tags: ["Backend", "Go"],
    techStack: ["Go", "Kafka", "Kubernetes", "Datadog", "PostgreSQL"],
    serviceSlugs: ["custom-software-development", "devops-automation", "software-testing-qa"],
    tagline: {
      en: "A high-throughput payment rail engineered for reliability.",
      fr: "Un rail de paiement à haut débit conçu pour la fiabilité.",
    },
    summary: {
      challenge: {
        en: "Existing rail couldn't keep up at peak hours; partial outages were costing real revenue.",
        fr: "Rail existant en surchauffe aux heures de pointe ; pannes partielles coûteuses.",
      },
      solution: {
        en: "Event-driven Go core with end-to-end observability and production-traffic load tests.",
        fr: "Cœur Go événementiel avec observabilité de bout en bout et tests de charge réalistes.",
      },
      impact: {
        en: "5× peak throughput, 180ms p95 latency, zero unplanned downtime in 12 months.",
        fr: "Débit ×5 en pointe, latence p95 180ms, aucune indisponibilité en 12 mois.",
      },
    },
    content: {
      client: { en: "PayStream", fr: "PayStream" },
      industry: { en: "Fintech", fr: "Fintech" },
      duration: { en: "9 months", fr: "9 mois" },
      cost: { en: "$220k – $280k", fr: "220 k$ – 280 k$" },
      services: {
        en: ["Backend engineering", "Distributed systems", "Observability"],
        fr: ["Ingénierie backend", "Systèmes distribués", "Observabilité"],
      },
      overview: {
        en: "PayStream needed to process millions of transactions per day with sub-second latency and zero data loss as they expanded into new markets.",
        fr: "PayStream devait traiter des millions de transactions par jour avec une latence inférieure à la seconde et aucune perte de données pour soutenir son expansion.",
      },
      challenge: {
        en: "Their existing rail couldn't keep up at peak hours, and partial outages were costing real revenue. Engineering needed a system that could scale horizontally without rewriting business logic.",
        fr: "Leur rail existant ne tenait plus aux heures de pointe et les pannes partielles coûtaient cher. L'équipe cherchait un système capable de scaler horizontalement sans réécrire la logique métier.",
      },
      solution: {
        en: "We rebuilt the core rail in Go with an event-driven architecture, added end-to-end observability, and ran load tests that mirrored production traffic before every release.",
        fr: "Nous avons reconstruit le rail en Go avec une architecture événementielle, ajouté une observabilité de bout en bout et mis en place des tests de charge reproduisant le trafic de production avant chaque release.",
      },
      results: {
        en: [
          "5× throughput at peak hours",
          "Latency reduced from 1.4s to 180ms",
          "Zero unplanned downtime in 12 months",
        ],
        fr: [
          "Débit multiplié par 5 aux heures de pointe",
          "Latence passée de 1,4 s à 180 ms",
          "Aucune indisponibilité non planifiée en 12 mois",
        ],
      },
      metrics: [
        { value: "5×", label: { en: "Peak throughput", fr: "Débit en pointe" } },
        { value: "180ms", label: { en: "p95 latency", fr: "Latence p95" } },
        { value: "0", label: { en: "Outages / year", fr: "Pannes / an" } },
      ],
    },
  },
  {
    slug: "clinicsync-scheduling",
    img: p2,
    title: "ClinicSync Scheduling",
    category: "Healthcare",
    tags: ["SaaS", "Web"],
    techStack: ["React", "Node.js", "PostgreSQL", "Redis", "AWS"],
    serviceSlugs: ["custom-software-development", "digital-solutions-analytics"],
    tagline: {
      en: "A scheduling SaaS that gave clinics back their day.",
      fr: "Un SaaS de planification qui a redonné du temps aux cliniques.",
    },
    summary: {
      challenge: {
        en: "Clinics juggling rigid or generic tools that slowed down booking and admin.",
        fr: "Cliniques jonglant entre outils rigides ou génériques qui ralentissaient tout.",
      },
      solution: {
        en: "Focused SaaS with fast booking, granular roles, and EMR connector framework.",
        fr: "SaaS ciblé avec réservation rapide, rôles fins et connecteurs EMR.",
      },
      impact: {
        en: "Booking 70% faster, no-shows down 32%, adopted by 90+ clinics in year one.",
        fr: "Réservation 70% plus rapide, absences -32%, plus de 90 cliniques en an 1.",
      },
    },
    content: {
      client: { en: "ClinicSync", fr: "ClinicSync" },
      industry: { en: "Healthcare", fr: "Santé" },
      duration: { en: "7 months", fr: "7 mois" },
      cost: { en: "$140k – $180k", fr: "140 k$ – 180 k$" },
      services: {
        en: ["SaaS product", "Web engineering", "Integrations"],
        fr: ["Produit SaaS", "Ingénierie web", "Intégrations"],
      },
      overview: {
        en: "ClinicSync wanted a modern scheduling platform that worked across small clinics and large networks, with deep integrations into existing EMR systems.",
        fr: "ClinicSync souhaitait une plateforme de planification moderne fonctionnant aussi bien pour les petites cliniques que pour les grands réseaux, avec une intégration poussée aux systèmes EMR existants.",
      },
      challenge: {
        en: "Existing tools were either too rigid or too generic. Front-desk teams needed speed, clinicians needed control, and admins needed visibility — all in one product.",
        fr: "Les outils existants étaient soit trop rigides, soit trop génériques. Les équipes d'accueil voulaient de la rapidité, les cliniciens du contrôle et les administrateurs de la visibilité — le tout dans un seul produit.",
      },
      solution: {
        en: "We shipped a focused SaaS with a fast booking experience, granular permissions, and a connector framework that integrates with the most common EMRs in under a week.",
        fr: "Nous avons livré un SaaS ciblé avec une expérience de prise de rendez-vous rapide, des permissions fines et un cadre de connecteurs s'intégrant aux EMR courants en moins d'une semaine.",
      },
      results: {
        en: [
          "Booking time cut by 70%",
          "No-show rate down 32%",
          "Adopted by 90+ clinics in year one",
        ],
        fr: [
          "Temps de réservation réduit de 70%",
          "Taux d'absence en baisse de 32%",
          "Adopté par plus de 90 cliniques la première année",
        ],
      },
      metrics: [
        { value: "70%", label: { en: "Faster bookings", fr: "Réservations plus rapides" } },
        { value: "32%", label: { en: "Fewer no-shows", fr: "Absences en baisse" } },
        { value: "90+", label: { en: "Clinics live", fr: "Cliniques en production" } },
      ],
    },
  },
  {
    slug: "vault-saas-admin",
    img: p3,
    title: "Vault SaaS Admin",
    category: "SaaS",
    tags: ["Dashboard", "TypeScript"],
    techStack: ["TypeScript", "React", "GraphQL", "PostgreSQL", "Auth0"],
    serviceSlugs: ["custom-software-development", "digital-solutions-analytics"],
    tagline: {
      en: "A unified admin console for a fast-growing SaaS.",
      fr: "Une console d'administration unifiée pour un SaaS en forte croissance.",
    },
    summary: {
      challenge: {
        en: "Internal teams managing customers, billing, and flags across half a dozen tools.",
        fr: "Équipes internes jonglant clients, facturation et flags sur six outils.",
      },
      solution: {
        en: "TypeScript admin with shared components, RBAC, and built-in audit logs.",
        fr: "Console TypeScript avec composants partagés, RBAC et logs d'audit intégrés.",
      },
      impact: {
        en: "Onboarding cut weeks → days, support 40% faster, zero unauthorized changes.",
        fr: "Formation semaines → jours, support 40% plus rapide, zéro changement non autorisé.",
      },
    },
    content: {
      client: { en: "Vault", fr: "Vault" },
      industry: { en: "SaaS", fr: "SaaS" },
      duration: { en: "4 months", fr: "4 mois" },
      cost: { en: "$80k – $110k", fr: "80 k$ – 110 k$" },
      services: {
        en: ["Product engineering", "Design system", "Internal tooling"],
        fr: ["Ingénierie produit", "Design system", "Outils internes"],
      },
      overview: {
        en: "Vault's internal teams were managing customers, billing, and feature flags across half a dozen tools. They needed one console — fast, safe, and built for scale.",
        fr: "Les équipes internes de Vault géraient clients, facturation et feature flags dans une demi-douzaine d'outils. Il leur fallait une console unique — rapide, sûre et conçue pour passer à l'échelle.",
      },
      challenge: {
        en: "Every team had its own workflow and its own UI. Onboarding new operators took weeks and small mistakes could affect real customer accounts.",
        fr: "Chaque équipe avait son propre workflow et sa propre interface. Former de nouveaux opérateurs prenait des semaines et la moindre erreur pouvait impacter de vrais comptes clients.",
      },
      solution: {
        en: "We designed a TypeScript-based admin with a shared component library, role-based access, and audit logs baked into every action so changes are always traceable.",
        fr: "Nous avons conçu une console TypeScript avec une bibliothèque de composants partagée, des accès basés sur les rôles et des logs d'audit intégrés à chaque action pour assurer la traçabilité.",
      },
      results: {
        en: [
          "Operator onboarding cut from weeks to days",
          "Support resolution time down 40%",
          "Zero unauthorized changes since launch",
        ],
        fr: [
          "Formation des opérateurs réduite de semaines à jours",
          "Temps de résolution support en baisse de 40%",
          "Aucun changement non autorisé depuis le lancement",
        ],
      },
      metrics: [
        { value: "5×", label: { en: "Faster onboarding", fr: "Formation plus rapide" } },
        { value: "40%", label: { en: "Faster support", fr: "Support plus rapide" } },
        { value: "100%", label: { en: "Audited actions", fr: "Actions auditées" } },
      ],
    },
  },
];

export const getProjectBySlug = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);

export const getProjectsByService = (serviceSlug: string) =>
  PROJECTS.filter((p) => p.serviceSlugs.includes(serviceSlug));

export const getSimilarProjects = (slug: string, max = 3) => {
  const current = getProjectBySlug(slug);
  if (!current) return [];
  return PROJECTS.filter((p) => p.slug !== slug && p.category === current.category).slice(0, max);
};
