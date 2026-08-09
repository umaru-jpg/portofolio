export type ProjectCategory = "backend" | "fullstack";
export type ProjectIcon = "server" | "layout" | "database";

export interface Project {
  id: number;
  number: string;
  title: string;
  type: string;
  category: ProjectCategory;
  icon: ProjectIcon;
  short: string;
  desc: string;
  tags: string[];
  highlights: string[];
}

export const projectData: Record<number, Project> = {
  1: {
    id: 1,
    number: "01",
    title: "High-Throughput Payment Gateway Service",
    type: "BACKEND MICROSERVICE",
    category: "backend",
    icon: "server",
    short: "Microservice transaksi skala tinggi dengan penanganan konkurensi aman, Redis caching, dan sistem callback otomatis.",
    desc: "Sistem backend pemrosesan transaksi berkecepatan tinggi dengan integrasi Webhook Midtrans dan Redis Caching untuk menjamin nol duplikasi transaksi.",
    tags: ["Node.js", "Redis", "PostgreSQL"],
    highlights: [
      "Kapasitas penanganan konkurensi 1,200 req/sec",
      "Idempotency Key validation menggunakan Redis TTL",
      "Automated Dead Letter Queue (DLQ) re-try mechanism",
    ],
  },
  2: {
    id: 2,
    number: "02",
    title: "DevOps & Log Monitoring Dashboard",
    type: "FULLSTACK APP",
    category: "fullstack",
    icon: "layout",
    short: "Dashboard pemantauan status server real-time dengan grafik metrik CPU/Memory dan notifikasi otomatis Telegram Bot.",
    desc: "Dashboard internal real-time untuk memantau metrik penggunaan memori server, HTTP status codes, dan error alert via Telegram.",
    tags: ["React", "Express", "WebSockets"],
    highlights: [
      "WebSockets bidirectional real-time push",
      "Visualisasi grafik interaktif tanpa lag",
      "Alert threshold otomatis dengan variabel customizable",
    ],
  },
  3: {
    id: 3,
    number: "03",
    title: "Enterprise Auth & RBAC Microservice",
    type: "AUTHENTICATION SERVICE",
    category: "backend",
    icon: "database",
    short: "Sistem autentikasi terpusat dengan OAuth2, JWT Refresh Token Rotation, dan manajemen Role-Based Access Control.",
    desc: "Layanan otentikasi terpusat yang menangani ribuan user aktif harian dengan standar enkripsi tinggi.",
    tags: ["TypeScript", "Prisma ORM", "Docker"],
    highlights: [
      "JWT Access/Refresh token rotation",
      "Bcrypt password hashing & Rate Limiting protection",
      "Integration tests coverage > 90% dengan Jest",
    ],
  },
};

export interface TimelineItem {
  year: string;
  role: string;
  level: number;
  highlight: boolean;
  desc: string;
  tags: string[];
}

export const timelineData: TimelineItem[] = [
  {
    year: "2024",
    role: "SENIOR BACKEND ENGINEER",
    level: 5,
    highlight: true,
    desc: "Memimpin migrasi arsitektur monolith ke microservices berbasis Node.js & Docker. Mengoptimalkan performa kueri PostgreSQL hingga menurunkan latensi API sebesar 40%.",
    tags: ["Node.js", "PostgreSQL", "Docker", "Redis"],
  },
  {
    year: "2023",
    role: "FULL-STACK DEVELOPER",
    level: 4,
    highlight: false,
    desc: "Membangun portal internal untuk otomatisasi laporan keuangan dan integrasi payment gateway (Midtrans & Stripe). Mengimplementasikan SSR dengan Next.js & React.",
    tags: ["React / Next.js", "Express.js", "Tailwind CSS"],
  },
  {
    year: "2022",
    role: "JUNIOR SOFTWARE ENGINEER",
    level: 3,
    highlight: false,
    desc: "Mengembangkan RESTful API, integrasi otentikasi JWT, dan membuat skrip testing unit dengan Jest. Bertanggung jawab atas pemeliharaan bug sistem.",
    tags: ["JavaScript", "MySQL", "Git"],
  },
];
