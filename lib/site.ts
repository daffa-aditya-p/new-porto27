export const origin = "https://daffadev.my.id";
export const contact = {
  GitHub: "https://github.com/daffa-aditya-p",
  "Hugging Face": "https://huggingface.co/Daffaadityp/",
  LinkedIn: "https://www.linkedin.com/in/daffa-aditya-pratama-1a8977330/",
};
export const email = "daffaaditya@daffadev.my.id",
  altEmail = "daffaadityap@proton.me";
export const name = "Daffa Aditya Pratama";
export const role = (id: boolean) =>
  id
    ? "AI Engineer & Peneliti AI Independen"
    : "AI Engineer & Independent AI Researcher";
export const home = (id: boolean) => (id ? "/id/" : "/");
export const nav = (id: boolean) => [
  ["project", id ? "Karya" : "Work"],
  ["lab", id ? "Lab Riset" : "Research Lab"],
  ["about", id ? "Tentang" : "About"],
  ["contact", id ? "Kontak" : "Contact"],
];
export const schools = (id: boolean) => [
  ["2016 – 2022", "SDN Jatiwaringin 6"],
  ["2022 – 2025", "SMP Negeri 109 Jakarta"],
  ["2025 – " + (id ? "Sekarang" : "Present"), "SMK Negeri 26 Jakarta"],
];
export const major = (id: boolean) =>
  id
    ? "Sistem Informatika, Jaringan, dan Aplikasi (SIJA)"
    : "Information Systems, Networking, and Applications (SIJA)";
export const awards = (id: boolean) => [
  [
    "2026",
    "Techtopia Vol. 2",
    "Web Design",
    id ? "Juara 2 & Juara Favorit" : "2nd Place & Favorite Winner",
  ],
  [
    "2026",
    "Technocup",
    "Web Development · Universitas Pembangunan Jaya (UPJ)",
    id ? "Juara 2" : "2nd Place",
  ],
  [
    "2025",
    "Microsoft Alkademi",
    "AI Competition Minecraft",
    id ? "Finalis" : "Finalist",
  ],
  [
    "2025",
    "Techtopia Vol. 1",
    "Web Design",
    id ? "Juara Favorit" : "Favorite Winner",
  ],
];
export const bio = (id: boolean) =>
  id
    ? "Saya mempelajari cara kerja model bahasa sampai ke operasi matriksnya, dan cara basis data menyimpan satu baris sampai ke tata letak byte di disk. Saya menguji pemahaman itu lewat kode."
    : "I like to follow a language model down to its matrix operations, or a database row down to the bytes on disk. Building my own tools is how I test what I understand.";
export type Locale = { id: boolean };
