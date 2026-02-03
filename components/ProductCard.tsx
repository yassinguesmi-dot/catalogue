import Image from 'next/image'

interface Product {
  id: string
  name: string
  nameEn: string
  nameAr: string
  category: 'or' | 'argent'
  type: string
  image: string
  poids: string
  purete: string
  prix: string
}

export default function ProductCard({ product }: { product: Product }) {
  const isCategoryOr = product.category === 'or'
  const borderColor = isCategoryOr ? 'border-amber-300' : 'border-slate-300'
  const badgeBg = isCategoryOr ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-800'

  return (
    <div className={`rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border-l-4 ${borderColor}`}>
      <div className="relative h-64 sm:h-72 w-full bg-muted">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>

      <div className="p-4 space-y-3">
        {/* Category Badge */}
        <div className="flex gap-2">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${badgeBg}`}>
            {isCategoryOr ? '🟡 Or / Gold' : '⚪ Argent / Silver'}
          </span>
        </div>

        {/* Product Name (Bilingual) */}
        <div>
          <h3 className="font-bold text-lg text-foreground">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground italic">
            {product.nameEn}
          </p>
          <p className="text-xs text-muted-foreground font-bold">
            {product.nameAr}
          </p>
        </div>

        {/* Product Type */}
        <p className="text-sm text-muted-foreground border-b pb-2">
          {product.type}
        </p>

        {/* Details */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-muted-foreground font-semibold">Poids / Weight</p>
            <p className="font-bold text-foreground">{product.poids}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-semibold">Pureté / Purity</p>
            <p className="font-bold text-foreground">{product.purete}</p>
          </div>
        </div>

        {/* Price */}
        <div className="bg-primary rounded-lg p-3 text-center">
          <p className="text-xs text-primary-foreground font-semibold opacity-75">Prix / Price</p>
          <p className="text-2xl font-bold text-primary-foreground">
            {product.prix}
          </p>
          <p className="text-xs text-primary-foreground mt-1">
            💬 Négociable / Negotiable
          </p>
        </div>
      </div>
    </div>
  )
}
