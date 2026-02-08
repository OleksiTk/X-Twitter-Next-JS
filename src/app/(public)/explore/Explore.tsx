"use client";

import { useSearchParams } from "next/navigation";

export default function ExploreParams() {
  const params = useSearchParams();
  const tag = params.get("tag");
  return (
    <>
      <div>
        <div>
          <h1 className="text-3xl font-bold m-6">Explore{tag && ` #${tag}`}</h1>
        </div>
      </div>
    </>
  );
}
