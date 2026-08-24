export default function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
      <button
        role="tab"
        aria-selected={activeCategory === "all"}
        onClick={() => onChange("all")}
        className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
          activeCategory === "all" ? "bg-sindoor text-white" : "bg-rice-card border border-rice-line text-ink-soft hover:border-sindoor"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          role="tab"
          aria-selected={activeCategory === cat.id}
          onClick={() => onChange(cat.id)}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            activeCategory === cat.id ? "bg-sindoor text-white" : "bg-rice-card border border-rice-line text-ink-soft hover:border-sindoor"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
