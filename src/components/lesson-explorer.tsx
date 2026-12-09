"use client";

import { useState } from "react";
import type { Level } from "@/lib/site";
import { ArrowRightIcon, PlayIcon } from "./icons";
import { LiteYouTube } from "./lite-youtube";

export type LessonCard = {
  id: string;
  title: string;
  topic: string;
  url: string;
  level: Level | null;
  date: string;
  phrases: { text: string; meaning: string; shortUrl?: string }[];
};

const FILTERS: ("Tất cả" | Level)[] = ["Tất cả", "A2", "B1", "B2"];

export const levelStyles: Record<Level, string> = {
  A2: "bg-amber-100 text-amber-800 ring-amber-200",
  B1: "bg-brand-100 text-brand-700 ring-brand-200",
  B2: "bg-violet-100 text-violet-800 ring-violet-200",
};

export function LevelBadge({ level }: { level: Level | null }) {
  if (!level) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ring-inset ${levelStyles[level]}`}
    >
      {level}
    </span>
  );
}

export function LessonExplorer({ lessons }: { lessons: LessonCard[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tất cả");
  const visible = lessons.filter((l) => filter === "Tất cả" || l.level === filter);

  return (
    <div>
      <div role="tablist" aria-label="Lọc theo trình độ" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = f === filter;
          const count =
            f === "Tất cả" ? lessons.length : lessons.filter((l) => l.level === f).length;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-ink text-white shadow-md"
                  : "bg-white text-ink-soft ring-1 ring-ink/10 hover:ring-brand-400 hover:text-ink"
              }`}
            >
              {f}
              <span className={`ml-1.5 text-xs ${active ? "text-white/60" : "text-ink-soft/60"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl bg-white p-8 text-center text-ink-soft ring-1 ring-ink/5">
          Chưa có bài mới cho trình độ này — xem toàn bộ trên kênh YouTube nhé!
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((lesson) => (
            <article
              key={lesson.id}
              className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:shadow-xl hover:shadow-brand-500/10"
            >
              <LiteYouTube id={lesson.id} title={lesson.title} />
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3 text-sm text-ink-soft">
                  <LevelBadge level={lesson.level} />
                  <time>{lesson.date}</time>
                </div>
                <h3 className="text-xl leading-snug font-bold">{lesson.topic}</h3>

                {lesson.phrases.length > 0 && (
                  <div className="mt-5 border-t border-dashed border-ink/10 pt-5">
                    <p className="mb-3 text-xs font-bold tracking-wider text-brand-600 uppercase">
                      Cụm từ trong bài
                    </p>
                    <ul className="space-y-2.5">
                      {lesson.phrases.map((p) => (
                        <li key={p.text} className="flex items-start gap-3">
                          {p.shortUrl ? (
                            <a
                              href={p.shortUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/p inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 py-1 font-semibold text-brand-700 transition hover:bg-brand-500 hover:text-white"
                              title="Xem Shorts giải thích"
                            >
                              <PlayIcon className="size-3" />
                              {p.text}
                            </a>
                          ) : (
                            <span className="shrink-0 rounded-lg bg-brand-50 px-2.5 py-1 font-semibold text-brand-700">
                              {p.text}
                            </span>
                          )}
                          <span className="pt-1 text-sm text-ink-soft">{p.meaning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <a
                  href={lesson.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-ink hover:text-brand-600"
                >
                  Xem trên YouTube
                  <ArrowRightIcon className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
