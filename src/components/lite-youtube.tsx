"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "./icons";

/** Chỉ tải iframe YouTube khi người dùng bấm play — giữ trang nhẹ. */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden bg-ink"
      aria-label={`Phát video: ${title}`}
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent" />
      <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-brand-600 shadow-xl transition group-hover:scale-110 group-hover:bg-white">
        <PlayIcon className="ml-1 size-7" />
      </span>
    </button>
  );
}
