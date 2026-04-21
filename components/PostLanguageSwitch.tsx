"use client";

import { useLang } from "@/context/LanguageContext";

type Props = {
  en: React.ReactNode;
  vi: React.ReactNode;
};

export default function PostLanguageSwitch({ en, vi }: Props) {
  const { lang } = useLang();
  return <>{lang === "vi" && vi ? vi : en}</>;
}
