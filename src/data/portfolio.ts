export type ProjectCategory = "backend" | "fullstack" | "mobile";
export type ProjectIcon = "server" | "layout" | "database" | "mobile";

export interface Project {
  id: number;
  number: string;
  title: string;
  type: string;
  category: ProjectCategory;
  icon: ProjectIcon;
  link?: string;
  images: string[];
  short: string;
  desc: string;
  tags: string[];
  highlights: string[];
}

export const projectData: Record<number, Project> = {
  1: {
    id: 1,
    number: "01",
    title: "One2Any",
    type: "WEB APP",
    category: "fullstack",
    icon: "layout",
    link: "https://www.one2any.web.id/",
    images: ["/one2any/one2any_1.png", "/one2any/one2any_2.png"],
    short: "Website dengan frontend React dan backend Python — platform One2Any yang responsif, cepat, dan live di one2any.web.id.",
    desc: "Website resmi One2Any: frontend dibangun dengan React untuk tampilan yang modern dan responsif, backend menggunakan Python (FastAPI) untuk layanan API yang terstruktur dan cepat. Sudah live dan bisa diakses publik.",
    tags: ["React", "Python", "FastAPI"],
    highlights: [
      "Frontend React dengan komponen modular & responsif",
      "Backend Python dengan REST API terstruktur",
      "Sudah live dan diakses publik di one2any.web.id",
    ],
  },
  2: {
    id: 2,
    number: "02",
    title: "BLink",
    type: "MOBILE APP",
    category: "mobile",
    icon: "mobile",
    images: [
      "/Blink/halaman_utama.webp",
      "/Blink/halaman_pesan.webp",
      "/Blink/halaman_radar.webp",
    ],
    short: "Aplikasi kirim pesan via Bluetooth tanpa kuota — komunikasi peer-to-peer yang tetap jalan walau tanpa internet.",
    desc: "BLink adalah aplikasi mobile berbasis Flutter untuk mengirim pesan menggunakan koneksi Bluetooth. Tanpa jaringan internet maupun kuota, pengguna tetap bisa berkomunikasi langsung antar perangkat — cocok untuk area tanpa sinyal.",
    tags: ["Flutter", "Bluetooth", "Offline", "Dart"],
    highlights: [
      "Pengiriman pesan peer-to-peer via Bluetooth",
      "Bekerja tanpa internet & tanpa kuota",
      "Dibangun full dengan Flutter (Android)",
    ],
  },
  3: {
    id: 3,
    number: "03",
    title: "Go Repair",
    type: "MOBILE APP",
    category: "fullstack",
    icon: "server",
    images: [
      "/GoRepair/halaman-utama.webp",
      "/GoRepair/halaman-history.webp",
      "/GoRepair/halaman-navigasi.webp",
      "/GoRepair/halaman-rekam-jalur.webp",
      "/GoRepair/halaman-garasi.webp",
      "/GoRepair/halaman-profile.webp",
    ],
    short: "Aplikasi pencatatan servis motor — reminder kapan motor harus diservis. React Native di frontend, Go di backend.",
    desc: "Go Repair membantu pemilik motor mencatat jadwal dan riwayat servis, lengkap dengan pengingat kapan motor harus diservis. Frontend dibangun dengan React Native, backend REST API dengan Golang.",
    tags: ["React Native", "Golang", "REST API"],
    highlights: [
      "Pencatatan jadwal & riwayat servis motor",
      "Notifikasi reminder jadwal servis",
      "Backend REST API dengan Golang",
    ],
  },
};

export interface TimelineItem {
  id: number;
  year: string;
  role: string;
  level: number;
  highlight: boolean;
  desc: string;
  tags: string[];
}

export const timelineData: TimelineItem[] = [
  {
    id: 1,
    year: "2024",
    role: "SISWA SMK · SEKARANG",
    level: 2,
    highlight: true,
    desc: "Menempuh pendidikan di SMK Jakarta Pusat 1 jurusan Rekayasa Perangkat Lunak (RPL). Aktif mendalami pengembangan web — dari frontend hingga backend — dan terus mengasah skill lewat proyek nyata hingga sekarang.",
    tags: ["SMK Jakarta Pusat 1", "RPL", "Web Development"],
  },
  {
    id: 2,
    year: "2025",
    role: "JUL – DES · JUNIOR ENGINEER",
    level: 3,
    highlight: false,
    desc: "Bergabung sebagai Junior Engineer untuk mengembangkan dan memelihara layanan backend. Fokus pada pembuatan REST API, optimasi performa, serta kolaborasi tim menggunakan Git dan code review.",
    tags: ["Node.js", "REST API", "Git"],
  },
  {
    id: 3,
    year: "2026",
    role: "JAN – JUL · TEAM LEADER IT",
    level: 4,
    highlight: false,
    desc: "Memimpin tim IT dalam mengelola dan mengembangkan sistem internal. Bertanggung jawab atas pembagian tugas, koordinasi sprint, review kode anggota tim, dan memastikan target selesai tepat waktu.",
    tags: ["Leadership", "Sprint Planning", "Code Review"],
  },
];
