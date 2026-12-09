import Image from "next/image";
import {
  ArrowRightIcon,
  BookIcon,
  CheckIcon,
  FacebookIcon,
  HeadphonesIcon,
  MicIcon,
  PlusIcon,
  UsersIcon,
  YouTubeIcon,
  ZapIcon,
} from "@/components/icons";
import { LessonExplorer, LevelBadge, type LessonCard } from "@/components/lesson-explorer";
import { Waveform } from "@/components/waveform";
import { levels, site } from "@/lib/site";
import { getVideos, groupLessons, phrasesFromShorts } from "@/lib/youtube";

const dateFmt = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Ho_Chi_Minh",
});

export default async function Home() {
  const videos = await getVideos();
  const lessons: LessonCard[] = groupLessons(videos).map((l) => ({
    id: l.video.id,
    title: l.video.title,
    topic: l.topic,
    url: l.video.url,
    level: l.level,
    date: dateFmt.format(new Date(l.video.publishedAt)),
    phrases: l.phrases,
  }));
  const phrases = phrasesFromShorts(videos);
  const featured = phrases[0];

  return (
    <>
      <Header />
      <main>
        <Hero featured={featured} />
        <StatsStrip />
        <HowItWorks />
        <section id="bai-hoc" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="Mới lên sóng"
              title="Bài học mới nhất"
              description="Tự động cập nhật từ kênh YouTube. Bấm vào video để học ngay, bấm vào cụm từ để xem Shorts giải thích."
            />
            <LessonExplorer lessons={lessons} />
            <div className="mt-10 text-center">
              <a
                href={site.youtube.url + "/videos"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold ring-1 ring-ink/10 transition hover:ring-brand-400"
              >
                Xem tất cả video
                <ArrowRightIcon className="size-4" />
              </a>
            </div>
          </div>
        </section>
        <PhraseWall phrases={phrases} />
        <Levels />
        <Channels />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

/* ---------------------------------- Header --------------------------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2.5 font-extrabold tracking-tight">
          <Image src="/logo.jpg" alt="" width={36} height={36} className="rounded-full ring-1 ring-ink/10" />
          <span>Daily Shadowing Club</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
          <a href="#phuong-phap" className="hover:text-ink">Phương pháp</a>
          <a href="#bai-hoc" className="hover:text-ink">Bài học</a>
          <a href="#trinh-do" className="hover:text-ink">Trình độ</a>
          <a href="#cong-dong" className="hover:text-ink">Cộng đồng</a>
        </nav>
        <a
          href={site.youtube.subscribeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          <YouTubeIcon className="size-4" />
          <span className="hidden sm:inline">Đăng ký kênh</span>
          <span className="sm:hidden">Đăng ký</span>
        </a>
      </div>
    </header>
  );
}

/* ----------------------------------- Hero ---------------------------------- */

function Hero({ featured }: { featured?: ReturnType<typeof phrasesFromShorts>[number] }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[560px] rounded-full bg-brand-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-40 size-[420px] rounded-full bg-amber-100/70 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
            </span>
            Bài mới mỗi ngày<span className="hidden sm:inline"> · {site.tagline}</span>
          </p>
          <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Mỗi ngày vài phút,{" "}
            <span className="relative whitespace-nowrap text-brand-500">
              nói tiếng Anh
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 w-full text-brand-300"
                preserveAspectRatio="none"
              >
                <path d="M2 9c60-6 140-8 296-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            tự nhiên hơn.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Luyện nghe, luyện nói qua những đoạn hội thoại đời thường bằng phương pháp{" "}
            <strong className="text-ink">Shadowing</strong>. Không cần giỏi ngay từ đầu — nghe một
            chút, nói một chút và cùng nhau tiến bộ.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.youtube.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-youtube px-7 py-4 font-bold text-white shadow-lg shadow-youtube/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-youtube/30"
            >
              <YouTubeIcon className="size-5" />
              Đăng ký YouTube
            </a>
            <a
              href={site.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-facebook px-7 py-4 font-bold text-white shadow-lg shadow-facebook/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-facebook/30"
            >
              <FacebookIcon className="size-5" />
              Theo dõi Facebook
            </a>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-ink-soft">
            <CheckIcon className="size-4 text-brand-500" />
            Hoàn toàn miễn phí · Trình độ {site.stats.levels}
          </p>
        </div>

        <HeroCard featured={featured} />
      </div>
    </section>
  );
}

function HeroCard({ featured }: { featured?: ReturnType<typeof phrasesFromShorts>[number] }) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="animate-float rounded-[2rem] bg-ink p-7 text-white shadow-2xl shadow-ink/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.jpg" alt="" width={44} height={44} className="rounded-full" />
            <div>
              <p className="font-bold">Cụm từ hôm nay</p>
              <p className="text-xs text-white/50">{site.handle}</p>
            </div>
          </div>
          {featured && <LevelBadge level={featured.level} />}
        </div>

        <div className="mt-8">
          <p className="text-3xl leading-tight font-extrabold text-brand-300">
            “{featured?.text ?? "keep it down"}”
          </p>
          <p className="mt-3 text-white/75">
            {featured?.meaning ?? "làm nhỏ tiếng lại, bớt ồn"}
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold tracking-wider text-white/50 uppercase">
            <span>Nghe</span>
            <span>Nhại theo</span>
            <span>Tiến bộ</span>
          </div>
          <Waveform bars={32} className="h-12 justify-between" barClassName="bg-brand-400" />
        </div>

        <a
          href={featured?.shortUrl ?? site.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand-500 py-3.5 font-bold transition hover:bg-brand-400"
        >
          <MicIcon className="size-5" />
          Luyện ngay trên YouTube
        </a>
      </div>

      <div className="absolute -bottom-6 -left-4 hidden rotate-[-4deg] rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-ink/5 sm:block">
        <p className="text-xs text-ink-soft">Mỗi bài chỉ</p>
        <p className="text-lg font-extrabold">vài phút ⏱️</p>
      </div>
      <div className="absolute -top-5 -right-3 hidden rotate-[5deg] rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-ink/5 sm:block">
        <p className="text-lg font-extrabold">🎧 Listen</p>
        <p className="text-xs text-ink-soft">Repeat · Improve</p>
      </div>
    </div>
  );
}

/* ---------------------------------- Stats ---------------------------------- */

function StatsStrip() {
  const stats = [
    { value: site.stats.videos, label: "video bài học & Shorts" },
    { value: site.stats.facebookFollowers, label: "người theo dõi Facebook" },
    { value: site.stats.levels, label: "trình độ theo khung CEFR" },
    { value: "0đ", label: "miễn phí trọn đời" },
  ];
  return (
    <section className="border-y border-ink/5 bg-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{s.value}</dd>
            <dd className="mt-1 text-sm text-ink-soft">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------- How it works ------------------------------ */

function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-sm font-bold tracking-widest uppercase ${dark ? "text-brand-300" : "text-brand-600"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold tracking-tight text-balance sm:text-4xl ${dark ? "text-white" : ""}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink-soft"}`}>{description}</p>
      )}
    </div>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: HeadphonesIcon,
      title: "Nghe hội thoại",
      body: "Một tình huống đời thường ngắn gọn: đi khám, quên ví, nhờ hàng xóm bớt ồn, thương lượng deadline…",
    },
    {
      icon: BookIcon,
      title: "Đoán nghĩa & từ vựng",
      body: "Thử đoán nghĩa trước, rồi học kỹ 3 cụm từ đắt giá nhất trong bài — kèm giải thích tiếng Việt dễ hiểu.",
    },
    {
      icon: MicIcon,
      title: "Luyện nói Shadowing",
      body: "Nghe từng câu và nói đuổi theo ngay lập tức, bắt chước ngữ điệu, nhịp và cách nối âm của người bản xứ.",
    },
    {
      icon: ZapIcon,
      title: "Ôn lại bằng Shorts",
      body: "Mỗi cụm từ có một video Shorts riêng để ôn nhanh trong 1 phút — lướt điện thoại cũng là đang học.",
    },
  ];

  return (
    <section id="phuong-phap" className="scroll-mt-20 bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              dark
              eyebrow="Phương pháp Shadowing"
              title="Nghe như người bản xứ, nói như người bản xứ."
              description="Shadowing là kỹ thuật “nói đuổi”: bạn nghe một câu và lặp lại gần như cùng lúc, như một cái bóng. Cách này giúp tai quen tốc độ thật và miệng quen phát âm tự nhiên — nhanh hơn nhiều so với chỉ học ngữ pháp."
            />
            <Waveform bars={40} className="h-16" barClassName="bg-brand-500/70" />
          </div>

          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300">
                    <s.icon className="size-6" />
                  </span>
                  <span className="text-4xl font-extrabold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Phrase wall ------------------------------ */

function PhraseWall({ phrases }: { phrases: ReturnType<typeof phrasesFromShorts> }) {
  if (phrases.length === 0) return null;
  return (
    <section className="overflow-hidden bg-brand-500 py-14">
      <p className="mb-6 text-center text-sm font-bold tracking-widest text-white/80 uppercase">
        Bạn đã biết những cụm từ này chưa?
      </p>
      <div className="flex flex-wrap justify-center gap-3 px-5">
        {phrases.map((p) => (
          <a
            key={p.shortUrl}
            href={p.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={p.meaning}
            className="rounded-full bg-white/15 px-5 py-2.5 text-lg font-bold text-white ring-1 ring-white/25 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-brand-700"
          >
            {p.text}
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- Levels --------------------------------- */

function Levels() {
  const tone = {
    A2: "from-amber-50 to-white ring-amber-200/70",
    B1: "from-brand-50 to-white ring-brand-200/70",
    B2: "from-violet-50 to-white ring-violet-200/70",
  } as const;

  return (
    <section id="trinh-do" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          center
          eyebrow="Chọn trình độ"
          title="Bắt đầu đúng chỗ của bạn"
          description="Mỗi video đều ghi rõ trình độ theo khung CEFR. Chọn mức vừa sức — hơi khó một chút là vừa đẹp."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {levels.map((l) => (
            <div key={l.id} className={`rounded-3xl bg-linear-to-b p-7 ring-1 ${tone[l.id]}`}>
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-extrabold tracking-tight">{l.id}</span>
                <span className="font-semibold text-ink-soft">{l.name}</span>
              </div>
              <p className="mt-4 leading-relaxed text-ink-soft">{l.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Channels -------------------------------- */

function Channels() {
  return (
    <section id="cong-dong" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          center
          eyebrow="Tham gia câu lạc bộ"
          title="Hai kênh, một mục tiêu: nói tiếng Anh mỗi ngày"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <ChannelCard
            href={site.youtube.subscribeUrl}
            icon={<YouTubeIcon className="size-7" />}
            accent="bg-youtube"
            name="YouTube"
            handle={site.handle}
            headline="Nơi chứa toàn bộ bài học"
            points={[
              "Video hội thoại Shadowing theo từng tình huống",
              "Shorts giải thích cụm từ, ôn nhanh trong 1 phút",
              "Phân loại rõ trình độ A2, B1, B2",
            ]}
            cta="Đăng ký kênh YouTube"
            stat={`${site.stats.videos} video`}
          />
          <ChannelCard
            href={site.facebook.url}
            icon={<FacebookIcon className="size-7" />}
            accent="bg-facebook"
            name="Facebook"
            handle="/dailyshadowingclub"
            headline="Góc nhỏ để cùng nhau học mỗi ngày"
            points={[
              "Nhận bài học mới ngay trên bảng tin",
              "Cùng luyện tập với cộng đồng người học",
              "Thêm động lực để không bỏ dở giữa chừng",
            ]}
            cta="Theo dõi trên Facebook"
            stat={`${site.stats.facebookFollowers} người theo dõi`}
          />
        </div>
      </div>
    </section>
  );
}

function ChannelCard(props: {
  href: string;
  icon: React.ReactNode;
  accent: string;
  name: string;
  handle: string;
  headline: string;
  points: string[];
  cta: string;
  stat: string;
}) {
  return (
    <div className="flex flex-col rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-ink/5 sm:p-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className={`flex size-14 items-center justify-center rounded-2xl text-white ${props.accent}`}>
            {props.icon}
          </span>
          <div>
            <p className="text-xl font-extrabold">{props.name}</p>
            <p className="text-sm text-ink-soft">{props.handle}</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-ink-soft">
          <UsersIcon className="size-4" />
          {props.stat}
        </span>
      </div>
      <h3 className="mt-8 text-2xl font-bold">{props.headline}</h3>
      <ul className="mt-5 space-y-3">
        {props.points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-ink-soft">
            <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand-500" />
            {p}
          </li>
        ))}
      </ul>
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-9 inline-flex items-center justify-center gap-2 rounded-full py-4 font-bold text-white transition hover:opacity-90 ${props.accent}`}
      >
        {props.cta}
        <ArrowRightIcon className="size-5" />
      </a>
    </div>
  );
}

/* ------------------------------------ FAQ ---------------------------------- */

function Faq() {
  const faqs = [
    {
      q: "Shadowing là gì?",
      a: "Shadowing là phương pháp luyện nói bằng cách nghe một câu tiếng Anh và lặp lại gần như ngay lập tức, bắt chước cả ngữ điệu, nhịp điệu và cách nối âm. Đây là cách luyện phản xạ nghe – nói rất hiệu quả mà bạn có thể tự tập ở nhà.",
    },
    {
      q: "Mình mất gốc thì có theo được không?",
      a: "Được! Bắt đầu với các bài A2 — câu ngắn, tình huống quen thuộc, có giải thích tiếng Việt cho từng cụm từ. Không cần giỏi ngay từ đầu, chỉ cần đều đặn.",
    },
    {
      q: "Mỗi ngày nên học bao lâu?",
      a: "Chỉ cần vài phút. Mỗi video hội thoại chỉ vài phút, mỗi Shorts chưa tới 1 phút. Quan trọng là học đều mỗi ngày hơn là học dồn một lần thật nhiều.",
    },
    {
      q: "Học thế nào cho hiệu quả nhất?",
      a: "Nghe toàn bộ hội thoại 1–2 lần để hiểu ngữ cảnh, đoán nghĩa trước khi xem giải thích, rồi shadowing từng câu thành tiếng. Hãy thử ghi âm giọng mình và so sánh — bạn sẽ bất ngờ vì tiến bộ nhanh thế nào.",
    },
    {
      q: "Có mất phí không?",
      a: "Hoàn toàn miễn phí. Tất cả bài học đều có trên YouTube và Facebook của Daily Shadowing Club.",
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading center eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" />
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <PlusIcon className="size-5 shrink-0 text-brand-500 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Final CTA -------------------------------- */

function FinalCta() {
  return (
    <section className="px-5 py-20 sm:py-28">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-white sm:px-16 sm:py-20">
        <Waveform
          bars={60}
          className="absolute inset-x-0 bottom-0 h-24 justify-center opacity-20"
          barClassName="bg-brand-400"
        />
        <div className="relative">
          <p className="text-4xl">💛</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Từng quyết tâm học tiếng Anh rồi lại bỏ dở? Lần này để chúng mình đồng hành nhé!
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
            Biết đâu vài tháng nữa, bạn sẽ bất ngờ vì mình đã tiến bộ đến thế nào. 🌱
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={site.youtube.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-youtube px-7 py-4 font-bold transition hover:-translate-y-0.5"
            >
              <YouTubeIcon className="size-5" />
              Đăng ký YouTube
            </a>
            <a
              href={site.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 font-bold text-ink transition hover:-translate-y-0.5"
            >
              <FacebookIcon className="size-5 text-facebook" />
              Theo dõi Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-ink/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <div className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="" width={40} height={40} className="rounded-full ring-1 ring-ink/10" />
          <div>
            <p className="font-extrabold">{site.name}</p>
            <p className="text-sm text-ink-soft">{site.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={site.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex size-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition hover:bg-youtube hover:text-white"
          >
            <YouTubeIcon className="size-5" />
          </a>
          <a
            href={site.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex size-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition hover:bg-facebook hover:text-white"
          >
            <FacebookIcon className="size-5" />
          </a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-ink-soft/70">© 2026 {site.name}. Học tiếng Anh mỗi ngày 🌱</p>
    </footer>
  );
}
