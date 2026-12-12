import { useState } from 'react';
import { ArrowUpRight, Package } from 'lucide-react';
import {
  buildWhatsAppMessageUrl,
  SHELF_ASSET_URL,
  SHELF_PRODUCTS,
  ShelfCategory,
} from '../data/petCenterData';

const CATEGORY_TABS: { id: ShelfCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'caes', label: 'Cães' },
  { id: 'gatos', label: 'Gatos' },
  { id: 'petiscos', label: 'Petiscos' },
];

export function ShelfGallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<ShelfCategory>('todos');
  const [imageError, setImageError] = useState(false);

  const visibleProducts =
    selectedCategory === 'todos'
      ? SHELF_PRODUCTS
      : SHELF_PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="prateleira"
      className="border-y border-[#0A1E42]/10 bg-[#F5F7FB] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left Column: Real Store Shelf Photography */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[#0A1E42]/12 bg-white p-4 shadow-sm">
              <div className="relative flex-1 overflow-hidden rounded-lg bg-[#0A1E42]/5 min-h-[380px]">
                {!imageError ? (
                  <img
                    src={SHELF_ASSET_URL}
                    alt="Prateleira abastecida no Pet Center Divinópolis com Golden Gatos, Golden Fórmula, Golden Light, Pedigree Biscrok e Whiskas"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-[#0A1E42] p-8 text-center text-white">
                    <Package className="h-10 w-10 text-[#D91E2A]" aria-hidden="true" />
                    <p className="mt-4 font-display text-xl font-semibold">
                      Prateleira Principal Pet Center
                    </p>
                    <p className="mt-2 text-sm text-white/75">
                      Golden, Pedigree, Whiskas e petiscos selecionados.
                    </p>
                  </div>
                )}

                {/* Measured contrast scrim at bottom of photo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061226]/85 via-[#061226]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xs font-medium text-white/80">
                    Fotografia real da loja · R. Minas Gerais, 1592
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">
                    Estoque selecionado à pronta entrega
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Curated Shelf Catalog with Functional Filter */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#006CB5]">
                Nutrição & Petiscos
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-tight text-[#0A1E42] [text-wrap:balance]">
                Marcas de confiança direto da nossa prateleira para a tigela.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0A1E42]/75">
                Trabalhamos com linhas completas de rações secas, sachês, latas e
                biscoitos. Escolha uma categoria abaixo ou clique em qualquer item para
                consultar pesos e valores pelo WhatsApp.
              </p>

              {/* Functional Segmented Filter */}
              <div
                role="tablist"
                aria-label="Filtrar produtos por categoria"
                className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#0A1E42]/12 bg-white p-1"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0A1E42] ${
                        isActive
                          ? 'bg-[#0A1E42] text-white'
                          : 'text-[#0A1E42]/70 hover:text-[#0A1E42] hover:bg-[#F5F7FB]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Product List with Zero-Pill Metadata */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleProducts.map((product) => (
                  <a
                    key={product.id}
                    href={buildWhatsAppMessageUrl(
                      `Olá, Pet Center! Gostaria de saber o valor e os tamanhos disponíveis de ${product.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-lg border border-[#0A1E42]/12 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D91E2A]/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#0A1E42]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#0A1E42]/60">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.brand}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#0A1E42] group-hover:text-[#D91E2A] transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0A1E42]/70">
                        {product.detail}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#006CB5] group-hover:text-[#D91E2A]">
                      <span>Consultar disponibilidade</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
