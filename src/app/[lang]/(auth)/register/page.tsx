"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { useParams } from "next/navigation";
import type { Locale } from "@/shared/config/i18n";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const params = useParams<{ lang: Locale }>();

  return (
    <div className="max-w-sm mx-auto py-16 space-y-4">
      <h1 className="text-2xl font-semibold">Register</h1>
      <form
        className="space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          await signIn("credentials", {
            email,
            password,
            callbackUrl: `/${params.lang}`,
          });
        }}
      >
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" className="w-full">
          Create account
        </Button>
      </form>
      <div className="pt-2">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => signIn("google", { callbackUrl: `/${params.lang}` })}
        >
          Continue with Google
        </Button>
      </div>
    </div>
  );
}
