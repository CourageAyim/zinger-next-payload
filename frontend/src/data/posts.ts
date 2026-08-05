import featured from "@/assets/blog-featured.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import devops from "@/assets/service-devops.jpg";
import cloud from "@/assets/service-cloud.jpg";
import digital from "@/assets/service-digital.jpg";

export type PostType = "news" | "article";
export type PostCategory = "News" | "Development" | "DevOps" | "Design";

export interface PostBodyBlock {
  type: "p" | "h2" | "ul" | "quote";
  en: string | string[];
  fr: string | string[];
}

import type { StaticImageData } from "next/image";

export interface Post {
  slug: string;
  img: string | StaticImageData | { src: string } | Record<string, unknown>;
  type: PostType;
  category: PostCategory;
  title: { en: string; fr: string };
  excerpt: { en: string; fr: string };
  date: string;
  readMin: number;
  featured?: boolean;
  body: PostBodyBlock[];
}

const genericBody = (titleEn: string, titleFr: string): PostBodyBlock[] => [
  {
    type: "p",
    en: `In this piece we walk through the practical lessons behind "${titleEn}" — what worked, what didn't, and what we'd do differently next time.`,
    fr: `Dans cet article, nous partageons les leçons pratiques derrière "${titleFr}" — ce qui a marché, ce qui n'a pas marché et ce que nous referions différemment.`,
  },
  {
    type: "h2",
    en: "Why this matters",
    fr: "Pourquoi c'est important",
  },
  {
    type: "p",
    en: "Most teams underestimate how much leverage the right approach gives them. A small change in how you plan, ship, or test can save weeks of rework down the line.",
    fr: "La plupart des équipes sous-estiment l'effet de levier d'une bonne approche. Un petit changement dans la planification, la livraison ou les tests peut faire gagner des semaines.",
  },
  {
    type: "h2",
    en: "What we learned",
    fr: "Ce que nous avons appris",
  },
  {
    type: "ul",
    en: [
      "Start with the smallest thing that proves the idea.",
      "Automate what hurts more than once.",
      "Bring the team along — buy-in beats brilliance.",
      "Measure what changed, not just what shipped.",
    ],
    fr: [
      "Commencer par le plus petit truc qui prouve l'idée.",
      "Automatiser ce qui fait mal plus d'une fois.",
      "Embarquer l'équipe — l'adhésion vaut mieux que la brillance.",
      "Mesurer ce qui a changé, pas juste ce qui est livré.",
    ],
  },
  {
    type: "quote",
    en: "The teams that ship best aren't the smartest — they're the ones with the clearest feedback loops.",
    fr: "Les équipes qui livrent le mieux ne sont pas les plus brillantes — ce sont celles qui ont les boucles de feedback les plus claires.",
  },
  {
    type: "h2",
    en: "Where to go next",
    fr: "Et après ?",
  },
  {
    type: "p",
    en: "If any of this resonates, we'd love to compare notes. Reach out and tell us what you're working on — we'll send back a few thoughts within a day.",
    fr: "Si tout cela vous parle, nous serions ravis d'échanger. Dites-nous ce sur quoi vous travaillez — nous revenons avec quelques idées sous un jour.",
  },
];

export const POSTS: Post[] = [
  {
    slug: "zinger-systems-launches-eu-office",
    img: featured,
    type: "news",
    category: "News",
    featured: true,
    title: {
      en: "Zinger Systems opens its new European engineering office",
      fr: "Zinger Systems ouvre son nouveau bureau d'ingénierie européen",
    },
    excerpt: {
      en: "Eight senior engineers, one mission: bring our delivery standard closer to clients across the EU.",
      fr: "Huit ingénieurs seniors, une mission : rapprocher notre standard de livraison de nos clients européens.",
    },
    date: "Apr 18, 2026",
    readMin: 4,
    body: [
      {
        type: "p",
        en: "We're opening a new engineering office in the EU to be closer to our European clients. Eight senior engineers join the team from day one — covering software, DevOps, and cloud.",
        fr: "Nous ouvrons un nouveau bureau d'ingénierie en Europe pour être plus proches de nos clients européens. Huit ingénieurs seniors rejoignent l'équipe dès le premier jour — logiciel, DevOps et cloud.",
      },
      {
        type: "h2",
        en: "Why now",
        fr: "Pourquoi maintenant",
      },
      {
        type: "p",
        en: "Half of our new clients last year were based in Europe. Same time zone, same standards, faster collaboration — that's the goal.",
        fr: "La moitié de nos nouveaux clients l'an dernier étaient en Europe. Même fuseau, mêmes standards, collaboration plus rapide — c'est l'objectif.",
      },
      {
        type: "h2",
        en: "What stays the same",
        fr: "Ce qui ne change pas",
      },
      {
        type: "p",
        en: "Senior-only teams. Weekly demos. Clear pricing. The bar doesn't move — we just made it easier to reach.",
        fr: "Des équipes 100% seniors. Des démos hebdomadaires. Des tarifs clairs. Le niveau ne bouge pas — il devient juste plus accessible.",
      },
    ],
  },
  {
    slug: "partnership-with-fhir-platform",
    img: p2,
    type: "news",
    category: "News",
    title: {
      en: "New partnership accelerates HIPAA-compliant integrations",
      fr: "Un nouveau partenariat accélère les intégrations conformes HIPAA",
    },
    excerpt: {
      en: "We're joining forces with a leading FHIR platform to ship clinical integrations in days, not months.",
      fr: "Nous nous associons à une plateforme FHIR de premier plan pour livrer des intégrations cliniques en jours, pas en mois.",
    },
    date: "Apr 09, 2026",
    readMin: 3,
    body: genericBody(
      "HIPAA-compliant integrations, faster",
      "Intégrations conformes HIPAA, plus rapides",
    ),
  },
  {
    slug: "ci-pipeline-as-product",
    img: p1,
    type: "article",
    category: "DevOps",
    title: {
      en: "Why your CI pipeline is your most underrated product",
      fr: "Pourquoi votre pipeline CI est votre produit le plus sous-estimé",
    },
    excerpt: {
      en: "Treating your pipeline like a product is the single biggest leverage point most teams miss.",
      fr: "Traiter votre pipeline comme un produit est le plus grand levier que la plupart des équipes ratent.",
    },
    date: "Apr 12, 2026",
    readMin: 8,
    body: genericBody("CI pipeline as a product", "Le pipeline CI comme un produit"),
  },
  {
    slug: "kubernetes-vs-ecs-2026",
    img: devops,
    type: "article",
    category: "DevOps",
    title: {
      en: "Kubernetes vs ECS: a pragmatic 2026 comparison",
      fr: "Kubernetes vs ECS : une comparaison pragmatique en 2026",
    },
    excerpt: {
      en: "Both run containers. The honest tradeoffs are about team size, not technology.",
      fr: "Les deux exécutent des conteneurs. Les vrais arbitrages portent sur la taille d'équipe, pas la techno.",
    },
    date: "Apr 04, 2026",
    readMin: 7,
    body: genericBody("Kubernetes vs ECS", "Kubernetes vs ECS"),
  },
  {
    slug: "designing-dashboards-people-use",
    img: p2,
    type: "article",
    category: "Design",
    title: {
      en: "Designing dashboards people actually use",
      fr: "Concevoir des tableaux de bord vraiment utilisés",
    },
    excerpt: {
      en: "Density, hierarchy, and one ruthless rule that fixes 80% of dashboards we audit.",
      fr: "Densité, hiérarchie et une règle implacable qui corrige 80% des tableaux de bord audités.",
    },
    date: "Mar 28, 2026",
    readMin: 6,
    body: genericBody("Dashboards people use", "Tableaux de bord vraiment utilisés"),
  },
  {
    slug: "aws-bill-finops-wins",
    img: cloud,
    type: "article",
    category: "DevOps",
    title: {
      en: "Cutting your AWS bill without hurting performance",
      fr: "Réduire votre facture AWS sans nuire aux performances",
    },
    excerpt: {
      en: "Six FinOps wins we apply on almost every client engagement.",
      fr: "Six gains FinOps que nous appliquons sur presque chaque mission client.",
    },
    date: "Mar 19, 2026",
    readMin: 9,
    body: genericBody("Cutting AWS bills", "Réduire la facture AWS"),
  },
  {
    slug: "monolith-migration-without-freeze",
    img: p3,
    type: "article",
    category: "Development",
    title: {
      en: "Migrating a monolith without freezing features",
      fr: "Migrer un monolithe sans geler les fonctionnalités",
    },
    excerpt: {
      en: "The strangler-fig pattern, with the awkward parts no one writes about.",
      fr: "Le pattern strangler-fig, avec les parties inconfortables que personne ne raconte.",
    },
    date: "Mar 10, 2026",
    readMin: 10,
    body: genericBody("Monolith migration", "Migration de monolithe"),
  },
  {
    slug: "design-system-from-scratch",
    img: digital,
    type: "article",
    category: "Design",
    title: {
      en: "Shipping a design system from scratch in six weeks",
      fr: "Lancer un design system de zéro en six semaines",
    },
    excerpt: {
      en: "Tokens, components, and governance — what to build first and what to skip.",
      fr: "Tokens, composants et gouvernance — par quoi commencer et quoi laisser de côté.",
    },
    date: "Mar 02, 2026",
    readMin: 8,
    body: genericBody("Design system from scratch", "Design system de zéro"),
  },
];

export const FEATURED_POST = POSTS.find((p) => p.featured) ?? POSTS[0];

export const getPostBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

export const getRelatedPosts = (slug: string, limit = 3) => {
  const current = getPostBySlug(slug);
  if (!current) return [];
  const sameCat = POSTS.filter((p) => p.slug !== slug && p.category === current.category);
  const others = POSTS.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCat, ...others].slice(0, limit);
};
