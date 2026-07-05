export default function BlogPage() {
  const posts = [
    { title: "Cara Efektif Menggunakan Stop Loss", date: "2026-07-01" },
    { title: "Memahami Leverage pada Demo Trading", date: "2026-06-25" },
    { title: "Strategi Portfolio untuk Multi-Asset", date: "2026-06-10" },
  ];

  return (
    <section className="mx-auto max-w-4xl px-6 py-16 space-y-6">
      <h1 className="text-3xl font-semibold text-white">Blog</h1>
      <div className="space-y-4">
        {posts.map((post) => (
          <a key={post.title} href="#" className="block rounded-lg border border-neutral-800 bg-neutral-900/60 p-4 hover:bg-neutral-800 transition">
            <div className="text-sm font-medium text-white">{post.title}</div>
            <div className="mt-1 text-xs text-neutral-500">{post.date}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
