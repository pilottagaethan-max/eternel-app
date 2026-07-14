"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const router = useRouter();

  async function handleRegister() {
    const { data, error } = await supabase.auth.signUp({
  email,
  password,
});

if (error) {
  alert(error.message);
  return;
}

const user = data.user;

if (user) {
  const { error: guardianError } = await supabase
    .from("guardians")
    .insert({
      user_id: user.id,
    });

  if (guardianError) {
    alert(guardianError.message);
    return;
  }
}

router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-stone-50">

      <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow">

        <h1 className="text-3xl font-bold">
          Créer votre espace ÉTERNEL
        </h1>

        <div className="mt-8 flex flex-col gap-4">

          <input
            type="email"
            placeholder="Votre email"
            className="rounded-lg border p-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            className="rounded-lg border p-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleRegister}
            className="rounded-xl bg-stone-900 p-3 text-white"
          >
            Créer mon compte
          </button>

        </div>

      </div>

    </main>
  );
}