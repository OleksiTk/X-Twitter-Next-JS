// app/ssr/page.tsx
export default async function SSRPage() {
  const res = await fetch("https://fakestoreapi.com/products?limit=5", {
    cache: "no-store", // Це робить сторінку SSR
  });
  const products = await res.json();

  return (
    <div className="p-4 border-l border-gray-800 h-screen">
      <h1 className="text-xl font-bold mb-4">SSR Store (Live Data)</h1>
      {products.map((p: any) => (
        <div key={p.id} className="border-b border-gray-800 py-2">
          <p className="font-semibold">{p.title}</p>
          <p className="text-blue-400">${p.price}</p>
        </div>
      ))}
    </div>
  );
}
