"use client";

import React from "react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") return <button className="px-3 py-1">Loading...</button>;

  if (session) {
    return (
      <div className="flex items-center gap-3">
        {session.user?.image && (
          <img
            src={session.user.image}
            alt={session.user.name || "avatar"}
            className="h-8 w-8 rounded-full"
          />
        )}
        <span className="hidden sm:inline-block">{session.user?.name}</span>
        <button
          onClick={() => signOut()}
          className="ml-2 px-3 py-1 rounded bg-gradient-to-r from-[#4c839e] to-[#272c27] text-white"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn("google")}
      className="px-3 py-1 rounded bg-gradient-to-r from-[#4c839e] to-[#272c27] text-white"
    >
      Sign in
    </button>
  );
}
