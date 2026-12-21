"use client";

import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { useActionState, useState } from "react";
import { login, type LoginState } from "@/app/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, null);
  const [show, setShow] = useState(false);
  return (
    <form action={action} className="glass relative w-full max-w-sm rounded-3xl p-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" className="mx-auto mb-6 size-16" />
      <h1 className="mb-1 text-center text-2xl font-bold">لوحة التحكم</h1>
      <p className="mb-8 text-center text-sm text-mist">هذه المنطقة خاصة بالمالك فقط</p>
      <label className="relative block">
        <Lock className="absolute top-1/2 start-4 size-4 -translate-y-1/2 text-mist" />
        <input
          name="password"
          type={show ? "text" : "password"}
          required
          autoFocus
          autoComplete="current-password"
          placeholder="كلمة المرور"
          className="w-full rounded-2xl border border-line bg-white/5 py-3.5 ps-11 pe-11 outline-none focus:border-brand"
        />
        <button type="button" onClick={() => setShow((s) => !s)} className="absolute top-1/2 end-3 -translate-y-1/2 p-1 text-mist" aria-label="إظهار كلمة المرور">
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </label>
      {state?.error && <p className="mt-3 text-sm text-rose-300">{state.error === "Wrong password." ? "كلمة المرور غير صحيحة" : "محاولات كثيرة، حاول لاحقاً"}</p>}
      <button disabled={pending} className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-brand to-brand-2 py-3.5 font-semibold text-[#fff] disabled:opacity-60">
        {pending && <Loader2 className="size-4 animate-spin" />} دخول
      </button>
    </form>
  );
}
