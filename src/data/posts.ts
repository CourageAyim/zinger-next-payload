import featured from "@/assets/blog-featured.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import devops from "@/assets/service-devops.jpg";
import cloud from "@/assets/service-cloud.jpg";
import digital from "@/assets/service-digital.jpg";

export type PostType = "news" | "article";
export type PostCategory = "News" | "Development" | "DevOps" | "Design";

export interface Post {
  slug: string;
  img: string;
  type: PostType;
  category: PostCategory;
  title: { en: string; fr: string };
  excerpt: { en: string; fr: string };
  date: string;
  readMin: number;
  featured?: boolean;
}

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
  },
];

export const FEATURED_POST = POSTS.find((p) => p.featured) ?? POSTS[0];
