import Image from "next/image"

import { SectionShell } from "@/components/layout/section-shell"
import { shapedProducts } from "@/lib/projects"

export function ShapedProducts() {
  return (
    <SectionShell id="products" title="Products I've shaped">
      <ul className="-mx-2 flex flex-wrap gap-2 sm:-mx-4 sm:gap-4">
        {shapedProducts.map((product) => (
          <li
            key={product.name}
            className="flex min-h-10 items-center gap-2 rounded-xl px-2 py-2 transition-transform duration-200 ease-out hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:px-4"
          >
            {product.logoSrc ? (
              <Image
                src={product.logoSrc}
                alt=""
                width={24}
                height={24}
                className="size-6 shrink-0 rounded-md"
              />
            ) : (
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-md bg-surface-2 text-xs font-medium text-content-muted"
              >
                {product.name.charAt(0)}
              </span>
            )}
            <span className="text-base text-content-primary sm:text-lg">{product.name}</span>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
