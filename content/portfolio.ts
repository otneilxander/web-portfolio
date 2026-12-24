import type { StaticImageData } from "next/image";
import accumulationPoster from "@/public/work/accumulation-report-poster.webp";
import alertPoster from "@/public/work/alert-poster.jpg";
import commodityRotation from "@/public/work/commodity-rotation.webp";
import heatmap from "@/public/work/heatmap.webp";
import shareholderPoster from "@/public/work/shareholder-report-poster.webp";
import tekmerionLanding from "@/public/work/tekmerion.webp";

export type Preview = {
  label: string;
  image: StaticImageData;
  alt: string;
} & (
  | { kind: "image" }
  | { kind: "video"; src: string }
  | { kind: "pdf"; src: string; pages: number }
);

const simpleIcon = (slug: string) =>
  `https://cdn.simpleicons.org/${slug}/b5b5b5`;

export const profile = {
  name: "Otneil Xander Susanto",
  chineseName: "羅澤遠",
  role: "Software engineer",
  location: "Taiwan",
  timeZone: "Asia/Taipei",
  github: "https://github.com/otneilxander",
  linkedin: "https://linkedin.com/in/nielderto",
  email: "nielderto@gmail.com",
};

export const hostinginside = {
  company: "Hostinginside",
  title: "Software Engineer",
  story: [
    "I joined in late September 2026. They already have a working app, and I’m helping rebuild it on a modern stack.",
    "So far I’ve worked on billing, connecting PayPal and ECPay, and on a KYC tool that records video. It uses sockets for the live connection, saves the video in chunks, and has workers join them back together.",
    "What I’m happiest about isn’t a feature, though. It’s learning to think first: what the API should expose, what the browser never needs to see, and whether I really need another table or another query.",
    "It’s also my first time really working in an office. Private IPs, Argo CD and Komodo were all new to me, and I’m still figuring some of it out.",
  ],
  stack: [
    { name: "Next.js", logo: simpleIcon("nextdotjs") },
    { name: "TypeScript", logo: simpleIcon("typescript") },
    { name: "PostgreSQL", logo: simpleIcon("postgresql") },
    { name: "Argo CD", logo: simpleIcon("argo") },
    {
      name: "Komodo",
      logo: "https://komo.do/img/favicon.ico",
    },
    { name: "Redis", logo: simpleIcon("redis") },
  ],
};

export const versatile = {
  company: "Versatile.ID",
  href: "https://versatile.id",
  hostname: "versatile.id",
  title: "Frontend Engineer",
  story: [
    "I found this one through a LinkedIn post. We were about five people and I was the only frontend developer, so I built their first website.",
    "A lot of the job was going back and forth with the designer: what we could build, what we couldn’t, and how each page should look on desktop and on a phone.",
    "It was short, but it was my first time writing code for someone else, and it taught me how to work with people.",
  ],
  stack: [
    { name: "Next.js", logo: simpleIcon("nextdotjs") },
    { name: "TypeScript", logo: simpleIcon("typescript") },
    { name: "Tailwind CSS", logo: simpleIcon("tailwindcss") },
    { name: "shadcn/ui", logo: simpleIcon("shadcnui") },
    {
      name: "Motion",
      logo: "https://motion.dev/favicon.ico",
    },
  ],
};

export const education = {
  school: "Asia University",
  degree: "Bachelor of Computer Science and Information Engineering",
  years: "2023 – 2027",
};

export const tekmerion = {
  title: "Tekmerion",
  href: "https://tekmerion.lol",
  hostname: "tekmerion.lol",
  tagline: "Stock market analysis for IDX",
  summary:
    "My first production-ready project: a stock market analysis tool for the Indonesia Stock Exchange (IDX). It shows who is accumulating a stock, and who is behind it.",
  image: tekmerionLanding,
  alt: "Tekmerion landing page with the headline Read the tape. Find the owner.",
  story: [
    {
      title: "What it does",
      paragraphs: [
        "Every trade on the IDX goes through a broker. Tekmerion adds up what each broker buys and sells and draws it over the price chart, so you can see who is building a position.",
        "You can also replay a trading day. Press play and the order book moves the way it did that day, at up to 10× speed, while you practise with a simulated Rp100 million.",
        "Then there is ownership. Pick a shareholder and follow the chain up to the person behind it, or across to the other stocks they hold.",
      ],
    },
    {
      title: "The interface",
      paragraphs: [
        "There are a lot of numbers here, so I drew them wherever I could. Ownership is a map you can drag and zoom, the whole market is a heatmap, and broker activity is a set of lines on the chart.",
        "It is built with Next.js and shadcn/ui, and it works in English and Indonesian.",
      ],
    },
    {
      title: "Behind the scenes",
      paragraphs: [
        "Market data is the expensive part. Every request uses up a paid quota, so once a trading day is over, its data is saved and reused.",
        "The backend runs as two programs. An Express API answers the pages you open. A background worker watches for each day’s data to be published, then prepares the most used pages before anyone asks for them.",
        "Postgres holds the permanent records, Redis keeps recent answers fast, and TimescaleDB stores 30 days of order books for the replay. Clerk handles sign-in and Midtrans handles payments.",
      ],
    },
  ],
};

export const screener = {
  title: "IDX Screener Tool",
  tagline: "Tekmerion prototype",
  summary:
    "The raw prototype that came before Tekmerion: a set of single-use tools that turn IDX data into reports, charts and alerts. I shared some of them with Alphabet Trader, a community of IDX traders.",
  previews: [
    {
      kind: "image",
      label: "Heatmap",
      image: heatmap,
      alt: "Treemap of Indonesian stocks grouped by sector and coloured by daily change",
    },
    {
      kind: "pdf",
      label: "Accumulation report",
      src: "/work/accumulation-report.pdf",
      pages: 7,
      image: accumulationPoster,
      alt: "First page of the accumulation report, listing tickers with their campaign brokers",
    },
    {
      kind: "image",
      label: "Commodity rotation",
      image: commodityRotation,
      alt: "Quadrant chart of commodity themes by relative strength and momentum",
    },
    {
      kind: "video",
      label: "Alert demo",
      src: "/work/alert.mp4",
      image: alertPoster,
      alt: "Chat bot posting trade alerts for individual tickers",
    },
    {
      kind: "pdf",
      label: "Shareholder report",
      src: "/work/shareholder-report.pdf",
      pages: 58,
      image: shareholderPoster,
      alt: "First page of the shareholder report, listing ownership changes by ticker",
    },
  ] satisfies Preview[],
};

export const stack = [
  { name: "TypeScript", logo: simpleIcon("typescript") },
  { name: "React", logo: simpleIcon("react") },
  { name: "Next.js", logo: simpleIcon("nextdotjs") },
  { name: "Node.js", logo: simpleIcon("nodedotjs") },
  { name: "Express", logo: simpleIcon("express") },
  { name: "Tailwind CSS", logo: simpleIcon("tailwindcss") },
  { name: "shadcn/ui", logo: simpleIcon("shadcnui") },
  { name: "PostgreSQL", logo: simpleIcon("postgresql") },
  { name: "Drizzle", logo: simpleIcon("drizzle") },
  { name: "Redis", logo: simpleIcon("redis") },
  { name: "Prisma", logo: simpleIcon("prisma") },
  { name: "TimescaleDB", logo: simpleIcon("timescale") },
  { name: "BullMQ", logo: "https://bullmq.io/favicon.ico" },
  { name: "Zod", logo: simpleIcon("zod") },
];

export const tools = [
  { name: "Neon", logo: simpleIcon("neon") },
  { name: "Supabase", logo: simpleIcon("supabase") },
  { name: "Clerk", logo: simpleIcon("clerk") },
  { name: "Docker", logo: simpleIcon("docker") },
  { name: "GitHub", logo: simpleIcon("github") },
  { name: "GitLab", logo: simpleIcon("gitlab") },
  { name: "GitHub Actions", logo: simpleIcon("githubactions") },
  { name: "Cloudflare", logo: simpleIcon("cloudflare") },
  { name: "Railway", logo: simpleIcon("railway") },
  { name: "Kubernetes", logo: simpleIcon("kubernetes") },
  { name: "Argo CD", logo: simpleIcon("argo") },
  { name: "Grafana", logo: simpleIcon("grafana") },
];
