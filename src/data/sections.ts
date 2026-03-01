export type SectionId =
  | "hero"
  | "bo-bo"
  | "com-don-khoai"
  | "chao-cam"
  | "banh-bot-mi-hap"
  | "mon-noi-bat"
  | "ve-bao-cap";

export type SectionIcon = "home" | "food" | "grid" | "book";

export type Section = {
  id: SectionId;
  label: string;
  icon: SectionIcon;
};

export const sections: Section[] = [
  { id: "hero", label: "Trang chủ", icon: "home" },
  { id: "bo-bo", label: "Bo bo", icon: "food" },
  { id: "com-don-khoai", label: "Cơm độn khoai", icon: "food" },
  { id: "chao-cam", label: "Cháo cám", icon: "food" },
  { id: "banh-bot-mi-hap", label: "Bánh bột mì hấp", icon: "food" },
  { id: "mon-noi-bat", label: "Món nổi bật", icon: "grid" },
  { id: "ve-bao-cap", label: "Về thời bao cấp", icon: "book" },
];
