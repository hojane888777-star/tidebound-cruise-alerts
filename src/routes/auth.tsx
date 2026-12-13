import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in / 登入｜Cruise Deal Notifier" },
      { name: "description", content: "登入 Cruise Deal Notifier，查看你的郵輪清倉追蹤。" },
      { property: "og:title", content: "Sign in / 登入｜Cruise Deal Notifier" },
      { property: "og:description", content: "登入 Cruise Deal Notifier，查看你的郵輪清倉追蹤。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignInPage,
});

function SignInPage() {
  return <AuthForm mode="signin" />;
}
