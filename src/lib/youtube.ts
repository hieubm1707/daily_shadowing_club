import { cacheLife } from "next/cache";
import { fallbackFeed } from "./fallback-feed";
import { site, type Level } from "./site";

export type Video = {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  isShort: boolean;
  level: Level | null;
  description: string;
};

export type Phrase = {
  text: string;
  meaning: string;
  shortUrl?: string;
};

export type Lesson = {
  video: Video;
  topic: string;
  level: Level | null;
  phrases: Phrase[];
};

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtube.channelId}`;

function decodeEntities(s: string) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function tag(xml: string, name: string) {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decodeEntities(m[1].trim()) : "";
}

function parseLevel(title: string): Level | null {
  const m = title.match(/\b(A2|B1|B2)\b/i);
  return m ? (m[1].toUpperCase() as Level) : null;
}

export function parseFeed(xml: string): Video[] {
  const entries = xml.split("<entry>").slice(1);
  return entries
    .map((entry) => {
      const id = tag(entry, "yt:videoId");
      const title = tag(entry, "title");
      const href = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1] ?? "";
      return {
        id,
        title,
        url: href || `https://www.youtube.com/watch?v=${id}`,
        publishedAt: tag(entry, "published"),
        isShort: href.includes("/shorts/"),
        level: parseLevel(title),
        description: tag(entry, "media:description"),
      };
    })
    .filter((v) => v.id && v.title);
}

/** "- keep it down: làm nhỏ tiếng lại" → { text, meaning } */
function parseVocab(description: string): Phrase[] {
  return description
    .split("\n")
    .map((line) => line.match(/^\s*[-•]\s*([^:]+):\s*(.+)$/))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map((m) => ({ text: m[1].trim(), meaning: m[2].trim() }));
}

/** Tiêu đề Shorts dạng: "keep it down" nghĩa là gì? | Tiếng Anh B1 */
function shortPhrase(video: Video): string | null {
  return video.title.match(/^["“](.+?)["”]/)?.[1] ?? null;
}

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, "").trim();

/**
 * Mỗi bài học = 1 video hội thoại + các Shorts giải thích cụm từ cùng trình độ
 * được đăng sau đó. Gom chúng lại để hiển thị như một "bài học" hoàn chỉnh.
 */
export function groupLessons(videos: Video[]): Lesson[] {
  const shorts = videos.filter((v) => v.isShort);
  return videos
    .filter((v) => !v.isShort)
    .map((video) => {
      const phrases = parseVocab(video.description).map((p) => {
        const short = shorts.find((s) => {
          const sp = shortPhrase(s);
          return sp && normalize(sp) === normalize(p.text);
        });
        return { ...p, shortUrl: short?.url };
      });
      return {
        video,
        topic: video.title.split("|")[0].trim(),
        level: video.level,
        phrases,
      };
    });
}

/** Cụm từ lấy từ Shorts: "keep it down: làm nhỏ tiếng lại, bớt ồn. Dùng để…" */
export function phrasesFromShorts(videos: Video[]): (Phrase & { level: Level | null })[] {
  return videos
    .filter((v) => v.isShort)
    .map((v) => {
      const text = shortPhrase(v);
      const firstLine = v.description.split("\n")[0] ?? "";
      const meaning = firstLine.includes(":")
        ? firstLine.slice(firstLine.indexOf(":") + 1).split(".")[0].trim()
        : "";
      return text ? { text, meaning, shortUrl: v.url, level: v.level } : null;
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);
}

export async function getVideos(): Promise<Video[]> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`YouTube feed ${res.status}`);
    const videos = parseFeed(await res.text());
    if (videos.length === 0) throw new Error("YouTube feed empty");
    return videos;
  } catch (err) {
    console.warn("[youtube] dùng dữ liệu dự phòng:", err);
    return parseFeed(fallbackFeed);
  }
}
