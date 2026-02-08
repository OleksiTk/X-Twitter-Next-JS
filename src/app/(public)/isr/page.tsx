// app/isr/page.tsx
export default async function ISRPage() {
  const res = await fetch("https://fakestoreapi.com/products?limit=5", {
    next: { revalidate: 10 }, // Оновлювати кожні 10 секунд
  });
  const products = await res.json();

  return (
    <div className="p-4 border-l border-gray-800 h-screen">
      <h1 className="text-xl font-bold mb-4">ISR Store (Revalidating)</h1>
      <p className="text-xs text-gray-500 italic">
        Оновлюється у фоні кожні 10с
      </p>
      {products.map((p: any) => (
        <div key={p.id} className="border-b border-gray-800 py-2">
          {p.title}
        </div>
      ))}
    </div>
  );
}
