import { Link, Navigate, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSessionEmail } from "@/hooks/useAuthSession";
import { supabase } from "@/integrations/supabase/client";

const MIN_PASSWORD_LENGTH = 6;

const copy = {
  signin: {
    heading: "Sign in / 登入",
    intro: "歡迎回來，登入以查看你的郵輪追蹤。",
    submit: "Sign in / 登入",
    busy: "登入中…",
    switchText: "還沒有帳號？",
    switchLabel: "Sign up / 註冊",
  },
  signup: {
    heading: "Sign up / 註冊",
    intro: "建立帳號，開始追蹤郵輪清倉價。",
    submit: "Sign up / 註冊",
    busy: "建立帳號中…",
    switchText: "已經有帳號？",
    switchLabel: "Sign in / 登入",
  },
} as const;

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const text = copy[mode];
  const navigate = useNavigate();
  const sessionEmail = useSessionEmail();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (sessionEmail) return <Navigate to="/app" replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`密碼至少需要 ${MIN_PASSWORD_LENGTH} 個字元。Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (signUpError) {
          setError(signUpError.message);
          return;
        }
        if (!data.session) {
          setNotice("請到信箱點擊確認連結後再登入。Check your email to confirm your account.");
          return;
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) {
          setError("Email 或密碼不正確。Incorrect email or password.");
          return;
        }
      }
      await navigate({ to: "/app" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative isolate flex min-h-svh items-center justify-center overflow-hidden px-4 py-12">
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="fade-up w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-3 text-foreground">
          <BrandMark />
          <span className="text-lg font-semibold tracking-tight">Cruise Deal Notifier</span>
        </Link>
        <div className="rounded-2xl border border-border bg-card/80 p-7 shadow-glow backdrop-blur-sm sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{text.heading}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{text.intro}</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                placeholder="cruiser@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password / 密碼</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p role="status" className="text-sm text-primary-glow">
                {notice}
              </p>
            ) : null}
            <Button type="submit" variant="glow" size="lg" className="w-full" disabled={busy}>
              {busy ? text.busy : text.submit}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {text.switchText}{" "}
            <Link
              to={mode === "signin" ? "/signup" : "/auth"}
              className="font-medium text-primary-glow underline-offset-4 hover:underline"
            >
              {text.switchLabel}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
