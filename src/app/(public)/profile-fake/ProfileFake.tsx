"use client";

import { PAGES } from "@/src/config/pages.config";
import { useRouter } from "next/navigation";

export default function ProfileFakeShow() {
  const router = useRouter();
  return (
    <>
      <div>
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold m-6">Profile-Fake</h1>
          <button
            className="bg-white/90 p-4 text-black rounded-2xl cursor-pointer hover:bg-white/60"
            onClick={() => router.push(PAGES.HOME)}
          >
            Go to home
          </button>
        </div>
      </div>
    </>
  );
}
