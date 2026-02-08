// app/ssg/page.tsx
export default async function SSGPage() {
  const res = await fetch("https://fakestoreapi.com/products?limit=5");
  // По замовчуванню force-cache = SSG
  const products = await res.json();

  return (
    <div className="p-4 border-l border-gray-800 h-screen text-gray-400">
      <h1 className="text-xl font-bold mb-4 text-white">SSG Store (Static)</h1>
      <p className="mb-4 text-sm">
        Ці дані завантажені один раз під час білду.
      </p>
      {products.map((p: any) => (
        <div key={p.id} className="py-2 opacity-70">
          {p.title} - <span className="text-green-500">${p.price}</span>
        </div>
      ))}
    </div>
  );
}
