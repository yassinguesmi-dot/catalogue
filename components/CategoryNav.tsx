'use client';

interface CategoryNavProps {
  selectedCategory: 'all' | 'or' | 'argent'
  onSelectCategory: (category: 'all' | 'or' | 'argent') => void
}

export default function CategoryNav({ selectedCategory, onSelectCategory }: CategoryNavProps) {
  const categories = [
    { id: 'all', label: 'Tous / All', emoji: '✨' },
    { id: 'or', label: 'Or / Gold', emoji: '🟡' },
    { id: 'argent', label: 'Argent / Silver', emoji: '⚪' },
  ]

  return (
    <div className="flex gap-2 justify-center flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelectCategory(cat.id as 'all' | 'or' | 'argent')}
          className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
            selectedCategory === cat.id
              ? 'bg-primary text-primary-foreground shadow-md scale-105'
              : 'bg-muted text-foreground border border-border hover:bg-border'
          }`}
        >
          {cat.emoji} {cat.label}
        </button>
      ))}
    </div>
  )
}
