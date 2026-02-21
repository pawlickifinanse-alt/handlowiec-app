"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin@test.pl" && password === "1234") {
      localStorage.setItem("logged", "true");
      router.push("/dashboard");
    } else {
      alert("Niepoprawne dane logowania");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Handlowiec 360
        </h1>

        <input
          className="w-full mb-4 p-2 border rounded-lg"
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mb-6 p-2 border rounded-lg"
          type="password"
          placeholder="Hasło"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800"
        >
          Zaloguj się
        </button>
      </div>
    </div>
  );
}