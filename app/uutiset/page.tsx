"use client";

import { useState, useEffect } from "react";
import Header from "../../components/Header";
import { members } from "../data/members";
import { toolGuides } from "../tools/guides";
import "./news-reactor.css";

type Stream = {
  id: string;
  user_login: string;
  user_name: string;
  title: string;
  viewer_count: number;
  started_at: string;
  thumbnail_url: string;
  game_name?: string;
};

type TwitchUser = {
  login: string;
  profile_image_url: string;
};

type Clip = {
  id: string;
  title: string;
  url: string;
  thumbnail_url: string;
  broadcaster_name: string;
  broadcaster_login: string;
  creator_name: string;
  created_at: string;
  view_count: number;
};

type News = {
  id: string;
  category: string;
  label: string;
  title: string;
  description: string;
  image: string;
  href: string;
  button: string;
  date?: string;
  live?: boolean;
  viewers?: number;
  portrait?: boolean;
};

const logo = "/images/ks-logo.png.png";

const categories = [
  "Kaikki",
  "Yhteisö",
  "Live",
  "Klipit",
  "KOPOSQUADTV",
  "Palvelut",
  "Työkalut",
  "Sivustopäivitykset",
];

function formatDate(date?: string) {
  if (!date) return "";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "";

  return value.toLocaleString("fi-FI", {
    timeZone: "Europe/Helsinki",
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function streamImage(stream: Stream) {
  return stream.thumbnail_url
    ?.replace("{width}", "960")
    .replace("{height}", "540") || logo;
}

function getTheme(category: string) {
  switch (category) {
    case "Live":
      return {
        color: "#ef4444",
        icon: "●",
      };
    case "Klipit":
      return {
        color: "#a855f7",
        icon: "▶",
      };
    case "KOPOSQUADTV":
      return {
        color: "#c084fc",
        icon: "◈",
      };
    case "Palvelut":
      return {
        color: "#34d399",
        icon: "%",
      };
    case "Työkalut":
      return {
        color: "#60a5fa",
        icon: "⚙",
      };
    case "Sivustopäivitykset":
      return {
        color: "#fbbf24",
        icon: "✦",
      };
    default:
      return {
        color: "#e879f9",
        icon: "✦",
      };
  }
}

export default function UutisetPage() {
  const [activeCategory, setActiveCategory] =
    useState("Kaikki");

  const [streams, setStreams] =
    useState<Stream[]>([]);

  const [users, setUsers] =
    useState<TwitchUser[]>([]);

  const [clips, setClips] =
    useState<Clip[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [updated, setUpdated] = useState("");
  const [visibleCount, setVisibleCount] = useState(9);

  const [siteNews, setSiteNews] =
    useState<News[]>([]);

  const [siteNewsAvailable, setSiteNewsAvailable] =
    useState(false);

  useEffect(() => {
    let cancelled = false;
    let liveRunning = false;
    let clipsRunning = false;
    let siteRunning = false;

    const channels = [
      ...new Set([
        ...members
          .map((member) => member.twitch.trim().toLowerCase())
          .filter(Boolean),
        "koposquadtv",
      ]),
    ];

    async function loadLive() {
      if (liveRunning) return;
      liveRunning = true;

      try {
        const groups: string[][] = [];

        for (let i = 0; i < channels.length; i += 100) {
          groups.push(channels.slice(i, i + 100));
        }

        const responses = await Promise.all(
          groups.map(async (group) => {
            const response = await fetch(
              `/api/live?users=${encodeURIComponent(group.join(","))}`,
              { cache: "no-store" }
            );

            if (!response.ok) {
              throw new Error("Live API error");
            }

            return response.json();
          })
        );

        if (cancelled) return;

        setStreams(
          responses.flatMap((result) => result.data || [])
        );

        setUsers(
          responses.flatMap((result) => result.users || [])
        );

        setUpdated(
          new Date().toLocaleTimeString("fi-FI", {
            timeZone: "Europe/Helsinki",
            hour: "2-digit",
            minute: "2-digit",
          })
        );

        setError(false);
      } catch {
        if (!cancelled) {
          setError(true);
          setStreams([]);
        }
      } finally {
        liveRunning = false;

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    async function loadClips() {
      if (clipsRunning) return;
      clipsRunning = true;

      try {
        const response = await fetch("/api/live/clips?mode=news", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Clips API error");
        }

        const data = await response.json();

        if (cancelled) return;

        const unique = new Map<string, Clip>();

        for (const clip of data.data || []) {
          unique.set(clip.id, clip);
        }

        setClips(
          Array.from(unique.values()).sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime()
          )
        );
      } catch {
        // Säilytetään edellinen onnistunut klippilista.
      } finally {
        clipsRunning = false;
      }
    }

    async function loadSiteNews() {
      if (siteRunning) return;
      siteRunning = true;

      try {
        const response = await fetch("/api/news", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const data = await response.json();

        if (!cancelled && Array.isArray(data.data)) {
          setSiteNews(data.data);
          setSiteNewsAvailable(true);
        }
      } catch {
        // Uutissivu toimii myös ilman tulevaa News API:a.
      } finally {
        siteRunning = false;
      }
    }

    loadLive();
    loadClips();

    // Otetaan käyttöön, kun automaattinen News API
    // rakennetaan seuraavassa vaiheessa.
loadSiteNews();

    const liveTimer = window.setInterval(loadLive, 60000);
    const clipTimer = window.setInterval(loadClips, 300000);

    return () => {
      cancelled = true;
      window.clearInterval(liveTimer);
      window.clearInterval(clipTimer);
    };
  }, []);

  function profileImage(username: string, fallback = "") {
    return (
      fallback ||
      users.find(
        (user) =>
          user.login.toLowerCase() === username.toLowerCase()
      )?.profile_image_url ||
      logo
    );
  }

  const memberNews: News[] = [...members]
    .reverse()
    .filter(
      (member) =>
        !member.role.toLowerCase().includes("perustaja")
    )
    .map((member) => {
      const role = member.role.toLowerCase();

      let title = `${member.name} mukana KOPOSQUADissa`;
      let label = "Jäsenesittely";

      if (role.includes("moderaattori")) {
        title = `${member.name} osana moderaattoritiimiä`;
        label = "Moderaattori";
      } else if (role.includes("striimaaja")) {
        title = `Tutustu striimaajaan ${member.name}`;
        label = "Striimaaja";
      } else if (role.includes("sisällöntuottaja")) {
        title = `Tutustu sisällöntuottajaan ${member.name}`;
        label = "Sisällöntuottaja";
      }

      return {
        id: `member-${member.twitch || member.name}`,
        category: "Yhteisö",
        label,
        title,
        description:
          member.bio?.split("\n\n")[0] ||
          `${member.name} on osa KOPOSQUAD-yhteisöä.`,
        image: profileImage(member.twitch, member.image),
        href: member.twitch
          ? `/member/${encodeURIComponent(member.twitch)}`
          : "/#tiimi",
        button: "Tutustu jäseneen",
        portrait: true,
      };
    });

  const liveNews: News[] = streams
    .map((stream) => {
      const official =
        stream.user_login.toLowerCase() === "koposquadtv";

      const member = members.find(
        (item) =>
          item.twitch.toLowerCase() ===
          stream.user_login.toLowerCase()
      );

      const name = official
        ? "KOPOSQUADTV"
        : member?.name || stream.user_name;

      return {
        id: `live-${stream.id || stream.user_login}`,
        category: official ? "KOPOSQUADTV" : "Live",
        label: "Suora lähetys",
        title: `${name} aloitti suoran lähetyksen!`,
        description: stream.title,
        image: streamImage(stream),
        href: `https://www.twitch.tv/${stream.user_login}`,
        button: "Katso suoraa lähetystä",
        date: stream.started_at,
        live: true,
        viewers: stream.viewer_count,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.date || 0).getTime() -
        new Date(a.date || 0).getTime()
    );

  const clipNews: News[] = clips
    .filter((clip) => {
      const age =
        Date.now() - new Date(clip.created_at).getTime();

      return age >= 0 && age < 14 * 24 * 60 * 60 * 1000;
    })
    .map((clip) => {
      const official =
        clip.broadcaster_login?.toLowerCase() ===
        "koposquadtv";

      const member = members.find(
        (item) =>
          item.twitch.toLowerCase() ===
          clip.broadcaster_login?.toLowerCase()
      );

      return {
        id: `clip-${clip.id}`,
        category: official ? "KOPOSQUADTV" : "Klipit",
        label: "Twitch-klippi",
        title: clip.title,
        description:
          `Kanava: ${member?.name || clip.broadcaster_name}. ` +
          `Klippi on kerännyt ${clip.view_count} katselukertaa.`,
        image: clip.thumbnail_url || logo,
        href: clip.url,
        button: "Katso klippi",
        date: clip.created_at,
      };
    });

const toolNews: News[] = Object.values(toolGuides).map((tool) => ({
  id: `tool-${tool.id}`,
  category: "Työkalut",
  label: "Käyttöopas",
  title: `${tool.name} – käyttöopas`,
  description: tool.description,
  image: tool.logoImage || logo,
href: `/tools?guide=${tool.id}`,
  button: "Tutustu työkaluun",
  portrait: true,
}));

const datedNews = [
    ...clipNews,
    ...siteNews,
  ].sort(
    (a, b) =>
      new Date(b.date || 0).getTime() -
      new Date(a.date || 0).getTime()
  );

  const news = Array.from(
    new Map(
      [...liveNews, ...datedNews].map(
        (item) => [item.id, item]
      )
    ).values()
  );

  const filteredNews =
    activeCategory === "Kaikki"
      ? news
      : news.filter(
          (item) => item.category === activeCategory
        );

  const featured =
    activeCategory === "Kaikki"
      ? liveNews[0] || datedNews[0]
      : undefined;

  const remainingNews = filteredNews.filter(
    (item) => item.id !== featured?.id
  );

  const visibleNews = remainingNews.slice(0, visibleCount);

  const externalLink = (href: string) =>
    href.startsWith("https://");

  function renderImage(item: News, featuredImage = false) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#100719] ${
          featuredImage
            ? "min-h-[300px] lg:min-h-[420px]"
            : "h-56"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.32),transparent_75%)]" />

        <img
          src={logo}
          alt=""
          className="pointer-events-none absolute -bottom-16 -right-10 w-64 -rotate-12 opacity-[0.07]"
        />

        <img
          src={item.image}
          alt=""
          onError={(event) => {
            if (!event.currentTarget.src.endsWith(logo)) {
              event.currentTarget.src = logo;
            }
          }}
          className={
            item.portrait
              ? `relative z-10 rounded-full border-2 border-purple-400/50 object-cover shadow-[0_0_55px_rgba(168,85,247,0.45)] transition duration-700 group-hover:scale-110 ${
                  featuredImage
                    ? "h-44 w-44"
                    : "h-32 w-32"
                }`
              : "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
          }
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {item.live && (
          <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-red-500/50 bg-black/80 px-4 py-2 text-xs font-black text-red-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
            LIVE
          </div>
        )}

        {item.live && typeof item.viewers === "number" && (
          <div className="absolute right-4 top-4 z-20 rounded-full bg-black/80 px-3 py-2 text-xs font-bold">
            {item.viewers} katsojaa
          </div>
        )}

        {item.label === "Twitch-klippi" && (
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black/60 text-2xl backdrop-blur-md transition group-hover:scale-125 group-hover:bg-purple-600">
              ▶
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="reactor-news relative min-h-screen overflow-hidden bg-[#030205] text-white">
      <Header activePage="uutiset" />

      <style jsx global>{`
        @keyframes ksNewsEnter {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes ksNewsFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(40px, -35px) scale(1.12);
          }
        }

        @keyframes ksNewsGradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .ks-news-enter {
          animation: ksNewsEnter 0.65s ease both;
        }

        .ks-news-float {
          animation: ksNewsFloat 12s ease-in-out infinite;
        }

        .ks-news-gradient {
          background-size: 250% 250%;
          animation: ksNewsGradient 6s ease infinite;
        }

        .ks-news-card {
          position: relative;
          isolation: isolate;
          transition:
            transform 0.4s ease,
            box-shadow 0.4s ease,
            border-color 0.4s ease;
        }

        .ks-news-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 65px rgba(147, 51, 234, 0.2);
        }

        .ks-news-button {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .ks-news-button::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255,255,255,0.18) 50%,
            transparent 80%
          );
          transform: translateX(-120%);
          transition: transform 0.65s ease;
        }

        .ks-news-button:hover::before {
          transform: translateX(120%);
        }

        @media (prefers-reduced-motion: reduce) {
          .ks-news-enter,
          .ks-news-float,
          .ks-news-gradient {
            animation: none !important;
          }

          .ks-news-card:hover {
            transform: none;
          }
        }
      `}</style>

      {/* ANIMOITU TAUSTA */}

      {/* KS-TAUSTALOGOT */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">

  <img
    src="/images/ks-logo.png.png"
    alt=""
    className="absolute -left-32 top-24 w-[500px] -rotate-12 opacity-[0.045]"
  />

  <img
    src="/images/ks-logo.png.png"
    alt=""
    className="absolute -right-32 top-40 w-[550px] rotate-12 opacity-[0.045]"
  />

  <div className="ks-news-float absolute -left-48 top-[850px]">
    <img
      src="/images/ks-logo.png.png"
      alt=""
      className="w-[650px] -rotate-12 opacity-[0.035]"
    />
  </div>

  <div className="ks-news-float absolute -right-48 top-[1500px]">
    <img
      src="/images/ks-logo.png.png"
      alt=""
      className="w-[700px] rotate-12 opacity-[0.035]"
    />
  </div>

  <img
    src="/images/ks-logo.png.png"
    alt=""
    className="absolute -bottom-40 left-1/2 w-[800px] -translate-x-1/2 opacity-[0.025]"
  />

</div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ks-news-float absolute -left-64 top-20 h-[650px] w-[650px] rounded-full bg-purple-700/20 blur-[180px]" />

        <div className="ks-news-float absolute -right-64 top-[500px] h-[650px] w-[650px] rounded-full bg-blue-700/15 blur-[200px]" />

        <div className="ks-news-float absolute -left-64 top-[1500px] h-[700px] w-[700px] rounded-full bg-fuchsia-700/10 blur-[200px]" />
      </div>

      {/* HERO */}

      <section className="relative z-10 border-b border-purple-500/15 px-6 pb-12 pt-24 md:pt-28">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              className="group inline-flex items-center gap-3 text-sm font-bold text-zinc-400 transition hover:text-purple-300"
            >
              <span className="transition group-hover:-translate-x-2">
                ←
              </span>
              Takaisin etusivulle
            </a>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs backdrop-blur-xl">
              <span
                className={`h-2 w-2 animate-pulse rounded-full ${
                  error
                    ? "bg-yellow-400"
                    : "bg-green-400"
                }`}
              />

              <span className="text-zinc-400">
                {loading
                  ? "Päivitetään..."
                  : error
                    ? "Live-tiedot eivät saatavilla"
                    : `Live-tiedot päivitetty ${updated}`}
              </span>
            </div>
          </div>

          <div className="ks-news-enter mx-auto mt-10 max-w-7xl text-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-purple-400/30 bg-purple-500/10 px-5 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />

              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-300">
                KOPOSQUAD NEWS CENTER
              </span>
            </div>

            <h1 className="mt-5 px-4 text-[clamp(1.8rem,6vw,5rem)] font-black uppercase leading-[1.15] tracking-[-0.025em]">
              AJAN
              <span className="ks-news-gradient inline-block pr-2 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-600 bg-clip-text text-transparent">
                KOHTAISTA
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              Yhteisön kuulumiset, suorat lähetykset,
              Twitch-klipit ja KOPOSQUADin ajankohtaiset
              tapahtumat yhdessä paikassa.
            </p>
          </div>

          {/* TILASTOT */}

          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                value: members.length,
                label: "Jäsentä",
                color: "text-purple-300",
              },
              {
                value: loading || error ? "–" : streams.length,
                label: "Nyt livessä",
                color: "text-red-400",
              },
              {
                value: clipNews.length,
                label: "Klippiä",
                color: "text-fuchsia-300",
              },
              {
                value: news.length,
                label: "Julkaisua",
                color: "text-blue-300",
              },
            ].map((stat, index) => (
              <div
                key={stat.label}
                style={{ animationDelay: `${index * 100}ms` }}
                className="reactor-news-stat ks-news-enter group rounded-2xl border border-white/10 bg-white/[0.035] p-6 text-center backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/50 hover:bg-purple-500/10"
              >
                <p className={`text-4xl font-black ${stat.color}`}>
                  {stat.value}
                </p>

                <p className="mt-2 text-xs font-black uppercase tracking-[0.2em] text-purple-200">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* KATEGORIAT */}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const active = activeCategory === category;

              const count =
                category === "Kaikki"
                  ? news.length
                  : news.filter(
                      (item) => item.category === category
                    ).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setVisibleCount(9);
                  }}
                  className={`ks-news-button group inline-flex items-center gap-3 rounded-xl border px-5 py-3 text-sm font-black transition-all duration-300 hover:-translate-y-1 active:scale-95 ${
                    active
                      ? "border-purple-400/60 bg-gradient-to-r from-purple-700 to-fuchsia-700 text-white shadow-[0_0_30px_rgba(168,85,247,0.35)]"
                      : "border-purple-500/25 bg-white/[0.035] text-purple-100 hover:border-purple-400/80 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.45)]"
                  }`}
                >
                  <span>{category}</span>

                  <span className="rounded-md bg-black/25 px-2 py-1 text-[10px]">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PÄÄUUTINEN */}

      {featured && (
        <section className="relative z-10 px-6 pt-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-fuchsia-400" />

              <p className="text-xs font-black uppercase tracking-[0.3em] text-purple-300">
                Nostossa juuri nyt
              </p>
            </div>

            <article
  data-category={featured.category}
  data-live={featured.live}
  className="ks-news-card ks-news-enter group grid overflow-hidden rounded-[32px] border border-purple-500/30 bg-gradient-to-br from-purple-950/40 via-zinc-950 to-black lg:grid-cols-2"
>

              {renderImage(featured, true)}

              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span
                  style={{
                    color: getTheme(featured.category).color,
                  }}
                  className="text-xs font-black uppercase tracking-[0.3em]"
                >
                  {featured.label}
                </span>

                <h2 className="mt-5 break-words text-3xl font-black leading-tight sm:text-5xl">
                  {featured.title}
                </h2>

                <p className="mt-5 line-clamp-4 leading-8 text-zinc-400">
                  {featured.description}
                </p>

                {featured.date && (
                  <p className="mt-4 text-xs text-zinc-500">
                    {formatDate(featured.date)}
                  </p>
                )}

                <a
                  href={featured.href}
                  target={
                    externalLink(featured.href)
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    externalLink(featured.href)
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="ks-news-button mt-8 inline-flex w-fit items-center gap-8 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-4 text-sm font-black transition hover:scale-105 hover:shadow-[0_0_35px_rgba(168,85,247,0.4)]"
                >
                  {featured.button}
                  <span>→</span>
                </a>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* UUTISVIRTA */}

      <section className="relative z-10 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-purple-400">
                KOPOSQUAD FEED
              </p>

              <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                {activeCategory === "Kaikki"
                  ? "Ajankohtaiset julkaisut"
                  : activeCategory}
              </h2>
            </div>

            <span className="rounded-full border border-purple-500/25 bg-purple-500/10 px-4 py-2 text-xs font-bold text-purple-300">
              {filteredNews.length} julkaisua
            </span>
          </div>

          {visibleNews.length === 0 ? (
            <div className="ks-news-enter rounded-[30px] border border-purple-500/20 bg-zinc-950/80 px-6 py-20 text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-500/30 bg-purple-500/10 text-4xl text-purple-300">
                {getTheme(activeCategory).icon}
              </div>

              <h3 className="mt-6 text-2xl font-black">
                Ei julkaisuja juuri nyt
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-zinc-500">
                {!siteNewsAvailable &&
                ["Palvelut", "Työkalut", "Sivustopäivitykset"].includes(activeCategory)
                  ? "Tämän kategorian automaattinen uutislähde otetaan käyttöön myöhemmin."
                  : "Tässä kategoriassa ei ole tällä hetkellä näytettäviä julkaisuja."}
              </p>

              <button
                type="button"
                onClick={() => {
                  setActiveCategory("Kaikki");
                  setVisibleCount(9);
                }}
                className="ks-news-button mt-7 rounded-xl bg-purple-600 px-7 py-3 font-bold transition hover:bg-purple-500"
              >
                Näytä kaikki julkaisut
              </button>
            </div>
          ) : (
            <div
              key={activeCategory}
              className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {visibleNews.map((item, index) => {
                const theme = getTheme(item.category);

                return (
<article
  key={item.id}
  data-category={item.category}
  data-live={item.live}
  style={{
    animationDelay: `${Math.min(index, 9) * 65}ms`,
  }}
                    className="ks-news-card ks-news-enter group flex flex-col overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br from-[#141019] via-[#09070d] to-[#11071b] hover:border-purple-400/50"
                  >
                    <div
                      style={{ backgroundColor: theme.color }}
                      className="h-[3px] w-full opacity-60 transition group-hover:opacity-100"
                    />

                    {renderImage(item)}

                    <div className="flex flex-1 flex-col p-6">

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          style={{
                            color: theme.color,
                            borderColor: `${theme.color}45`,
                            backgroundColor: `${theme.color}12`,
                          }}
                          className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-black uppercase tracking-wider"
                        >
                          {theme.icon} {item.label}
                        </span>

                        <span className="text-[10px] text-zinc-500">
                          {item.live
                            ? "Käynnissä"
                            : item.category}
                        </span>
                      </div>

                      <h3 className="mt-5 break-words text-2xl font-black leading-tight transition duration-300 group-hover:text-purple-300">
                        {item.title}
                      </h3>

                      <p className="mt-4 line-clamp-4 flex-1 text-sm leading-7 text-zinc-400">
                        {item.description}
                      </p>

                      {item.date && (
                        <p className="mt-4 text-xs text-zinc-500">
                          {formatDate(item.date)}
                        </p>
                      )}

                      <a
                        href={item.href}
                        target={
                          externalLink(item.href)
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          externalLink(item.href)
                            ? "noopener noreferrer"
                            : undefined
                        }
                        style={{
                          color: theme.color,
                          borderColor: `${theme.color}45`,
                          backgroundColor: `${theme.color}12`,
                        }}
                        className="ks-news-button mt-6 flex items-center justify-between rounded-xl border px-5 py-4 text-sm font-black transition duration-300 hover:brightness-150"
                      >
                        {item.button}

                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {visibleCount < remainingNews.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((current) => current + 9)
                }
                className="ks-news-button rounded-xl border border-purple-400/40 bg-gradient-to-r from-purple-700/30 to-fuchsia-700/30 px-10 py-4 font-black text-purple-200 transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(168,85,247,0.3)]"
              >
                Lataa lisää julkaisuja ↓
              </button>
            </div>
          )}

          {/* UUTISKESKUKSEN TILA */}

          <div className="reactor-news-system mt-20 overflow-hidden rounded-[28px] border border-purple-500/20 bg-gradient-to-r from-purple-950/30 via-black to-fuchsia-950/20 p-8 text-center">

            <div className="flex items-center justify-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />

              <p className="text-xs font-black uppercase tracking-[0.3em] text-purple-300">
                KOPOSQUAD AUTOMATIC NEWS
              </p>
            </div>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-500">
              Uutiskeskus hyödyntää KOPOSQUADin jäsenlistaa
              ja Twitchin rajapintoja. Live-tiedot
              tarkistetaan minuutin välein ja klipit
              viiden minuutin välein.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}