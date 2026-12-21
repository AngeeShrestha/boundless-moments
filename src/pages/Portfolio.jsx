import Card from '../components/Card';

export default function Portfolio({ items }) {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="font-display text-5xl font-semibold mb-10">Featured Projects</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map(it => (
          <Card key={it.id} item={it} />
        ))}
      </div>
    </main>
  );
}
