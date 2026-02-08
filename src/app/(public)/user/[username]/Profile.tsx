"use client";

import { useParams } from "next/navigation";

export default function Profile() {
  const params = useParams<{ username: string }>();
  return (
    <>
      <div>
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold m-6">Profile</h1>
          <p>@{params.username}</p>
        </div>
      </div>
    </>
  );
}
