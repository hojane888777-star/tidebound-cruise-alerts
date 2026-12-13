import { Link, createFileRoute } from "@tanstack/react-router";
import { BellRing, CalendarX2, Radar } from "lucide-react";

import heroAsset from "@/assets/cruise-hero.jpg.asset.json";
import { BrandMark } from "@/components/BrandMark";
import { FeatureCard } from "@/components/FeatureCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { useSessionEmail } from "@/hooks/useAuthSession";

const TITLE = "Cruise Deal Notifier｜郵輪清倉降價通知";
const DESCRIPTION =
  "設定航線與目標價，郵輪清倉大跳水就通知你。Set a cruise route and target price — we email you when clearance deals drop.";

// No og:image here: the hero is a bundled asset with a relative URL, so hosting
// supplies the social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const features = [
  {
    icon: Radar,
    title: "盯緊熱門郵輪航線",
    subtitle: "Always-on cruise watching",
    description: "持續監控基隆出發日韓航線與全球熱門郵輪，自動抓取清倉與早鳥最低艙房價。",
  },
  {
    icon: BellRing,
    title: "跳水價自動通知",
    subtitle: "Target-price email alerts",
    description: "低於你設定的目標預算，立刻寄信提醒你，附上旅行社與官網搶購連結。",
  },
  {
    icon: CalendarX2,
    title: "隨時取消",
    subtitle: "Cancel anytime",
    description: "月訂閱制，不想用隨時停，沒有綁約。",
  },
] as const;

function LandingPage() {
  const sessionEmail = useSessionEmail();

  return (
    <div className="flex min-h-svh flex-col">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-5 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-3 text-foreground">
            <BrandMark />
            <span className="truncate text-base font-semibold tracking-tight">
              Cruise Deal Notifier
            </span>
          </Link>
          {sessionEmail ? (
            <Button asChild variant="glow" className="shrink-0">
              <Link to="/app">Dashboard / 儀表板</Link>
            </Button>
          ) : (
            <Button asChild variant="glow" className="shrink-0">
              <Link to="/auth">Sign in / 登入</Link>
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1">
        <section className="relative isolate flex min-h-[92svh] items-start overflow-hidden sm:min-h-[88svh] sm:items-center">
          <img
            src={heroAsset.url}
            alt=""
            fetchPriority="high"
            width={1792}
            height={1008}
            className="absolute inset-x-0 bottom-0 -z-20 h-[62%] w-full object-cover object-[72%_center] sm:inset-0 sm:h-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-background from-40% to-transparent to-70% sm:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 hidden bg-linear-to-r from-background via-background/75 to-background/10 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent"
          />
          <div className="mx-auto w-full max-w-6xl px-4 pt-28 pb-20 sm:px-6">
            <div className="fade-up max-w-2xl">
              <p className="inline-flex items-center rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium tracking-wide text-primary-glow backdrop-blur-sm">
                郵輪清倉降價通知
              </p>
              <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Cruise Deal{" "}
                <span className="bg-linear-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Notifier
                </span>
              </h1>
              <p className="mt-6 text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
                設定航線與目標價，郵輪清倉大跳水就通知你
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Set a cruise route and target price — we email you when clearance deals drop.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="features-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <h2
              id="features-heading"
              className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              清倉艙房，不再錯過
            </h2>
            <p className="mt-3 text-muted-foreground">Never miss a clearance cabin again.</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delayMs={index * 120} className="h-full">
                <FeatureCard {...feature} />
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground sm:px-6">
          © 2026 Cruise Deal Notifier
        </div>
      </footer>
    </div>
  );
}
