// src/app/profile/[username]/page.tsx

// 1. ПРИБИРАЄМО "use client"
// 2. Отримуємо params як пропс (це стандартна поведінка Next.js)

interface Props {
  params: Promise<{ username: string }>;
}

export default async function Profile({ params }: Props) {
  // В нових версіях Next.js params — це Promise, тому робимо await
  const { username } = await params;

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h1 className="text-3xl font-bold m-6">Profile (Server)</h1>
      <p className="text-xl">@{username}</p>
    </div>
  );
}
