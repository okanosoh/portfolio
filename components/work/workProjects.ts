export type WorkProject = {
  size: "xl" | "wide" | "lg" | "md" | "tall";
  idx: string;
  year: string;
  en: string;
  href?: string;
  jp: string;
  tags: string[];
  img?: string;
  palette: string[];
};

export const defaultPalette = [
  "oklch(0.65 0.16 70)",
  "oklch(0.55 0.18 45)",
  "oklch(0.45 0.14 250)",
  "oklch(0.7 0.18 30)",
];

// 一覧カードの表示内容。詳細ページがあるものだけ `href` を持たせる。
export const projects: WorkProject[] = [
  {
    size: "xl",
    idx: "01",
    year: "2025",
    en: "事例画像から住宅メーカー検索",
    href: "/work/homes-image-search",
    jp: "LIFULL HOME'S 注文住宅の新規体験設計",
    tags: ["Product", "Web"],
    img: "/images/work/homes-mypage.jpg",
    palette: [
      "oklch(0.82 0.12 55)",
      "oklch(0.68 0.16 35)",
      "oklch(0.78 0.1 85)",
      "oklch(0.56 0.14 25)",
    ],
  },
  {
    size: "md",
    idx: "02",
    year: "2024",
    en: "お気に入り物件の地図表示機能",
    jp: "ダミー",
    tags: ["Product", "Web"],
    img: "/images/work/homes-mypage.jpg",
    palette: [
      "oklch(0.78 0.16 55)",
      "oklch(0.62 0.19 35)",
      "oklch(0.9 0.08 90)",
      "oklch(0.55 0.17 25)",
    ],
  },
  {
    size: "md",
    idx: "03",
    year: "2023",
    en: "注文住宅_UX/CRO/SEOの改善",
    jp: "ダミー",
    tags: ["Product", "Research"],
    img: "/images/work/homes-calendar.jpg",
    palette: [
      "oklch(0.75 0.18 55)",
      "oklch(0.55 0.2 25)",
      "oklch(0.72 0.14 170)",
      "oklch(0.85 0.12 80)",
    ],
  },
  {
    size: "xl",
    idx: "04",
    year: "2024",
    en: "LIFULL HOME'S Design Guideline",
    jp: "ダミー",
    tags: ["Brand", "Systems"],
    img: "/images/work/kiln-os.jpg",
    palette: [
      "oklch(0.4 0.18 240)",
      "oklch(0.6 0.18 30)",
      "oklch(0.3 0.12 220)",
      "oklch(0.7 0.2 55)",
    ],
  },
  {
    size: "md",
    idx: "05",
    year: "2025",
    en: "Figmaプラグイン",
    jp: "業務改善を目的にAIコーディングで開発したFigmaプラグイン",
    tags: ["Tools", "Product"],
    img: "/images/work/kiln-os.jpg",
    palette: [
      "oklch(0.7 0.2 90)",
      "oklch(0.55 0.18 65)",
      "oklch(0.85 0.14 95)",
      "oklch(0.45 0.15 55)",
    ],
  },
  {
    size: "wide",
    idx: "06",
    year: "2024",
    en: "住まい探しAIエージェント",
    jp: "ダミー",
    tags: ["AI", "Product"],
    img: "/images/work/shinakya.jpg",
    palette: [
      "oklch(0.7 0.2 45)",
      "oklch(0.55 0.22 28)",
      "oklch(0.85 0.1 60)",
      "oklch(0.45 0.18 20)",
    ],
  },
  {
    size: "md",
    idx: "07",
    year: "2024",
    en: "LIFULL Agri Loop",
    jp: "アグリテック企業のブランドデザイン",
    tags: ["Brand", "Web"],
    img: "/images/work/agri-loop.jpg",
    palette: [
      "oklch(0.7 0.2 45)",
      "oklch(0.78 0.15 75)",
      "oklch(0.55 0.18 35)",
      "oklch(0.85 0.08 90)",
    ],
  },
  {
    size: "md",
    idx: "08",
    year: "2023",
    en: "PROUD LIBERICA COFFEE",
    href: "/work/proud-liberica-coffee",
    jp: "貧困問題を解決する、廃材から生まれたコーヒー",
    tags: ["Brand", "Packaging", "Web"],
    img: "/images/work/liberica-coffee.jpg",
    palette: [
      "oklch(0.7 0.2 50)",
      "oklch(0.55 0.22 30)",
      "oklch(0.9 0.04 80)",
      "oklch(0.8 0.14 70)",
    ],
  },
  {
    size: "tall",
    idx: "09",
    year: "2023",
    en: "しなきゃ、なんてない。",
    jp: "10,000種類のAI画像で、多様な生き方を応援するブランドコミュニケーション",
    tags: ["Campaign", "AI", "Brand"],
    img: "/images/work/shinakya.jpg",
    palette: [
      "oklch(0.78 0.16 85)",
      "oklch(0.55 0.14 65)",
      "oklch(0.88 0.1 95)",
      "oklch(0.42 0.1 50)",
    ],
  },
  {
    size: "md",
    idx: "10",
    year: "2022",
    en: "SNSコミュニケーション",
    jp: "LIFULLのX公式アカウントの投稿のデザイン",
    tags: ["Brand", "Web"],
    img: "/images/work/shinakya.jpg",
    palette: [
      "oklch(0.35 0.2 290)",
      "oklch(0.55 0.22 305)",
      "oklch(0.25 0.15 270)",
      "oklch(0.7 0.18 325)",
    ],
  },
  {
    size: "lg",
    idx: "11",
    year: "2024",
    en: "ミュージックジャケット",
    href: "/work/project",
    jp: "プロダンスチームのオリジナル楽曲のアートワーク",
    tags: ["Art Direction", "Music"],
    img: "/images/work/alt-rhythm.jpg",
    palette: [
      "oklch(0.4 0.18 240)",
      "oklch(0.6 0.18 30)",
      "oklch(0.3 0.12 220)",
      "oklch(0.7 0.2 55)",
    ],
  },
  {
    size: "tall",
    idx: "12",
    year: "2023",
    en: "LIFULL HOME'S 卓上カレンダー",
    jp: "不動産会社に配布するカレンダーのデザイン",
    tags: ["Illustration", "Print"],
    img: "/images/work/homes-calendar.jpg",
    palette: [
      "oklch(0.75 0.18 55)",
      "oklch(0.55 0.2 25)",
      "oklch(0.72 0.14 170)",
      "oklch(0.85 0.12 80)",
    ],
  },
  {
    size: "md",
    idx: "13",
    year: "2022",
    en: "SHADOW CHANEL",
    jp: "CHANELの哲学を映す、光と影のインタラクティブアート。",
    tags: ["Interactive", "Brand"],
    img: "/images/work/liberica-coffee.jpg",
    palette: [
      "oklch(0.35 0.2 290)",
      "oklch(0.55 0.22 305)",
      "oklch(0.25 0.15 270)",
      "oklch(0.7 0.18 325)",
    ],
  },
];

export function getWorkProjectBySlug(slug: string) {
  return projects.find((project) => project.href === `/work/${slug}`);
}
