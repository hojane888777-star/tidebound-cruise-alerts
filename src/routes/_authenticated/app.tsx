import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Anchor, LogOut } from "lucide-react";

import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: "Dashboard｜Cruise Deal Notifier" },
      { name: "description", content: "你的郵輪清倉追蹤儀表板。" },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dashboard｜Cruise Deal Notifier" },
      { property: "og:description", content: "你的郵輪清倉追蹤儀表板。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppShell,
});

function AppShell() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-border bg-card/60 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-3 text-foreground">
            <BrandMark />
            <span className="truncate text-base font-semibold tracking-tight">
              Cruise Deal Notifier
            </span>
          </Link>
          <Button variant="outline" onClick={handleSignOut} className="shrink-0">
            <LogOut aria-hidden="true" />
            Sign out / 登出
          </Button>
        </div>
      </header>

      <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden px-4 py-16">
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/2 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
        />
        <section className="fade-up w-full max-w-2xl rounded-2xl border border-border bg-card/70 p-8 text-center backdrop-blur-sm sm:p-12">
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-xl bg-accent text-primary-glow">
            <Anchor className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-2xl font-bold tracking-tight break-words text-foreground sm:text-3xl">
            Hi {user.email}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-foreground/90">
            你的郵輪清倉追蹤儀表板即將上線 — 下一個里程碑會加上訂閱航線與艙等的功能。
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Your cruise dashboard is coming soon. Route &amp; cabin-subscription will be added in
            the next milestone.
          </p>
        </section>
      </main>
    </div>
  );
}
