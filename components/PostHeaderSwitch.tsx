"use client";

import { useLang } from "@/context/LanguageContext";

type Props = {
  titleEN: string;
  titleVI?: string;
  excerptEN: string;
  excerptVI?: string;
  type: string;
  date: string;
};

export default function PostHeaderSwitch({ titleEN, titleVI, excerptEN, excerptVI, type, date }: Props) {
  const { lang } = useLang();
  const title = lang === "vi" && titleVI ? titleVI : titleEN;
  const excerpt = lang === "vi" && excerptVI ? excerptVI : excerptEN;

  return (
    <div className="flex flex-col gap-4 mb-10">
      <p className="font-body text-xs tracking-widest3 uppercase text-ink/40">
        {type} — {date}
      </p>
      <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight">
        {title}
      </h1>
      <p className="font-body text-sm text-ink/50 leading-relaxed max-w-xl">
        {excerpt}
      </p>
    </div>
  );
}
