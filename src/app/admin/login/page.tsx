"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { adminLoginSchema } from "@/lib/validations";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { demoLogin, isDemoAuthenticated } from "@/lib/demo-store";
import { useEffect } from "react";
import { toast } from "@/components/ui/toast";
import { Mail, Lock, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  useEffect(() => {
    if (isDemoAuthenticated()) router.replace("/admin");
  }, [router]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    try {
      if (demoLogin(data.email, data.password)) {
        toast.success("Welcome back");
        router.push("/admin");
      } else {
        toast.error("Login failed", { description: "Use the demo credentials shown in the local demo guide." });
      }
    } catch {
      toast.error("Error", { description: "Please try again later." });
    }
  };

  return (
    <main className="grid min-h-screen bg-[#F5F2ED] lg:grid-cols-[1fr_0.82fr]">
      <section className="hidden bg-brown-dark lg:flex lg:flex-col lg:justify-between lg:p-14">
        <p className="font-serif text-xl tracking-[0.14em] text-ivory">LORE LUX</p>
        <div>
          <p className="eyebrow text-champagne-light">Admin atelier</p>
          <h1 className="mt-6 max-w-xl font-serif text-6xl leading-[1.02] text-ivory">A considered space for your store.</h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-ivory/55">Manage collections, enquiries and client orders from one calm workspace.</p>
        </div>
        <p className="text-[0.62rem] tracking-[0.14em] text-ivory/35 uppercase">LORE LUX · Secure administration</p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-12 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-muted uppercase hover:text-brown-dark">
            <ArrowLeft className="h-4 w-4" /> Back to storefront
          </Link>
          <p className="eyebrow">Welcome back</p>
          <h2 className="mt-5 font-serif text-4xl text-brown-dark">Sign in to LORE LUX.</h2>
          <p className="mt-3 text-sm text-muted">Enter your administrator credentials to continue.</p>
          <div className="mt-5 border border-champagne/30 bg-champagne/10 px-4 py-3 text-xs text-brown-dark">
            <p className="font-semibold">Local demo credentials</p>
            <p className="mt-1">Email: demo@lorelux.com</p>
            <p>Password: LoreLuxDemo123!</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
          <div>
            <label htmlFor="email" className="mb-2 flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-brown-dark uppercase">
              <Mail className="h-4 w-4" /> Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              className="luxury-input"
            />
            {errors.email && <p className="mt-1 text-xs text-brown-dark">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="password" className="mb-2 flex items-center gap-2 text-[0.68rem] font-semibold tracking-[0.12em] text-brown-dark uppercase">
              <Lock className="h-4 w-4" /> Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              className="luxury-input"
            />
            {errors.password && <p className="mt-1 text-xs text-brown-dark">{errors.password.message}</p>}
          </div>
            <button type="submit" disabled={isSubmitting} className="luxury-button luxury-button-primary w-full disabled:opacity-60">
              {isSubmitting ? "Signing in…" : "Sign in"}
            </button>
        </form>
        </div>
      </section>
    </main>
  );
}
