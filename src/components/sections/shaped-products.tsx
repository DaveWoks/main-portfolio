import { SectionShell } from "@/components/layout/section-shell"
import { shapedProducts } from "@/lib/projects"

export function ShapedProducts() {
  return (
    <SectionShell id="products" title="Products I've shaped">
      <ul className="grid grid-cols-2 border-t border-l border-line md:grid-cols-3">
        {shapedProducts.map((product) => (
          <li key={product.name} className="border-r border-b border-line p-6 sm:p-8">
            <p className="text-xl font-semibold tracking-tight text-content-primary sm:text-2xl">
              {product.name}
            </p>
            <p className="mt-2 text-sm text-content-secondary">{product.category}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
