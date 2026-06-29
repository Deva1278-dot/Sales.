"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock } from "lucide-react";
import Image from "next/image";
import { loginSchema, LoginFormValues } from "@/lib/schemas";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { SITE_NAME, SITE_TAGLINE, LOGO_URL } from "@/lib/constants";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setError("");

    if (isSupabaseConfigured()) {
      try {
        const supabase = createClient();
        const { error: authError } = await supabase.auth.signInWithPassword(data);
        if (authError) { setError(authError.message); return; }
        router.push("/admin");
        router.refresh();
        return;
      } catch { setError("Authentication failed"); return; }
    }

    const demoEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@devadharshan.com";
    const demoPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123";

    if (data.email === demoEmail && data.password === demoPassword) {
      document.cookie = "admin_session=authenticated; path=/; max-age=86400; SameSite=Lax";
      router.push("/admin");
      router.refresh();
    } else {
      setError("Invalid credentials. Demo: admin@devadharshan.com / admin123");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.08),transparent_70%)]" />
      <div className="relative w-full max-w-md rounded-2xl border border-gold/20 bg-card p-8 shadow-2xl shadow-gold/5">
        <div className="mb-8 text-center">
          <Image src={LOGO_URL} alt={SITE_NAME} width={200} height={80} unoptimized className="mx-auto mb-4 h-16 w-auto object-contain" />
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10">
            <Lock className="h-6 w-6 text-gold" />
          </div>
          <h1 className="font-display text-2xl font-bold text-gold">{SITE_NAME}</h1>
          <p className="text-sm text-silver-muted">{SITE_TAGLINE}</p>
          <p className="mt-1 text-xs text-silver-muted">Admin Panel</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div><Label>Email</Label><Input type="email" {...register("email")} placeholder="admin@devadharshan.com" /></div>
          <div><Label>Password</Label><Input type="password" {...register("password")} placeholder="••••••••" /></div>
          {error && <p className="rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-400">{error}</p>}
          <Button type="submit" className="w-full" disabled={isSubmitting}>{isSubmitting ? "Signing in..." : "Sign In"}</Button>
        </form>
      </div>
    </div>
  );
}
