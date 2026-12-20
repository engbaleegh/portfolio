import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-6">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute top-1/4 left-1/2 size-[500px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
      <LoginForm />
    </main>
  );
}
