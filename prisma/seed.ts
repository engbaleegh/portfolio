import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const projects = [
  {
    slug: "food-ordering-platform",
    titleEn: "Online Food Ordering Platform",
    titleAr: "منصة طلب الطعام أونلاين",
    summaryEn: "Full-stack food ordering system with shopping cart, authentication, online payments and a role-based admin dashboard.",
    summaryAr: "نظام متكامل لطلب الطعام مع سلة مشتريات ومصادقة ودفع إلكتروني ولوحة تحكم بصلاحيات.",
    highlightsEn: [
      "Shopping cart, authentication and Stripe online payments",
      "Role-based admin dashboard for products, orders and users",
      "Server-side rendering for better SEO and faster page loads",
      "Transactional emails for order confirmations with Resend",
    ],
    highlightsAr: [
      "سلة مشتريات ومصادقة ودفع إلكتروني عبر Stripe",
      "لوحة تحكم بصلاحيات لإدارة المنتجات والطلبات والمستخدمين",
      "عرض من جهة الخادم (SSR) لتحسين SEO وسرعة التحميل",
      "رسائل بريد تأكيد الطلبات عبر Resend",
    ],
    tech: ["Next.js (App Router)", "TypeScript", "React", "Redux Toolkit", "Prisma ORM", "PostgreSQL", "NextAuth", "Stripe", "Resend"],
    category: "Food Ordering",
    featured: true,
    order: 1,
  },
  {
    slug: "e-commerce-web-app",
    titleEn: "E-Commerce Web Application",
    titleAr: "تطبيق متجر إلكتروني",
    summaryEn: "Modern e-commerce platform with product browsing, cart management and secure checkout, powered by Strapi as a headless CMS.",
    summaryAr: "منصة تجارة إلكترونية حديثة لتصفح المنتجات وإدارة السلة والدفع الآمن، مع Strapi كنظام إدارة محتوى.",
    highlightsEn: [
      "Strapi CMS integrated as a headless content management system",
      "Clerk Auth for authentication and authorization",
      "Stripe payments and Resend transactional emails",
      "Fast, responsive storefront built with the App Router",
    ],
    highlightsAr: [
      "دمج Strapi CMS كنظام إدارة محتوى Headless",
      "مصادقة وصلاحيات عبر Clerk Auth",
      "دفع عبر Stripe ورسائل بريد عبر Resend",
      "واجهة متجر سريعة ومتجاوبة مبنية بالـ App Router",
    ],
    tech: ["Next.js (App Router)", "Strapi CMS", "Clerk Auth", "Stripe", "Resend", "Tailwind CSS"],
    category: "E-commerce",
    featured: true,
    order: 2,
  },
];

async function main() {
  // Only seed an empty database, so projects you delete from the dashboard stay deleted.
  if ((await db.project.count()) > 0) return console.log("Projects already exist, skipping seed");
  for (const p of projects) {
    await db.project.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }
  console.log(`Seeded ${projects.length} projects`);
}

main().finally(() => db.$disconnect());
