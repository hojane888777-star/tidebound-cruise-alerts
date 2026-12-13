import { createFileRoute } from "@tanstack/react-router";

import { AuthForm } from "@/components/AuthForm";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up / 註冊｜Cruise Deal Notifier" },
      { name: "description", content: "建立 Cruise Deal Notifier 帳號，郵輪清倉降價第一時間通知你。" },
      { property: "og:title", content: "Sign up / 註冊｜Cruise Deal Notifier" },
      {
        property: "og:description",
        content: "建立 Cruise Deal Notifier 帳號，郵輪清倉降價第一時間通知你。",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthForm mode="signup" />;
}
