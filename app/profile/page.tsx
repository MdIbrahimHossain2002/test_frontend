import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
import React from "react"; import Image from "next/image";

export default async function ProfilePage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect(`/api/auth/signin?callbackUrl=/profile`);
    }

    return (
        <main className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] p-8">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow">
                <h1 className="text-2xl font-bold">Profile</h1>
                <p className="mt-4">Name: {session.user?.name}</p>
                <p>Email: {session.user?.email}</p>
                {session.user?.image && (

                    <Image
                        src={session.user?.image || "/default-avatar.png"}
                        alt="Profile"
                        width={64}
                        height={64}
                        className="rounded-full"
                    />
                )}
            </div>
        </main>
    );
}
