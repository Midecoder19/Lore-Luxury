"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, Search, X, ChevronDown } from "lucide-react";
import { HAIR_TEXTURES, HAIR_LENGTHS } from "@/constants";
import { useDemoStore } from "@/hooks/use-demo-store";
import { ProductCard } from "@/components/products/product-card";

type SortOption = "featured" | "price-low" | "price-high" | "newest";

export function ShopCatalogue() {
  const searchParams = useSearchParams();
  const { database } = useDemoStore();
  const products = database.products.filter((product) => product.isPublished);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [texture, setTexture] = useState("");
  const [length, setLength] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(8);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesQuery = !normalisedQuery || `${product.name} ${product.shortDescription || ""}`.toLowerCase().includes(normalisedQuery);
      const matchesCategory = !category || product.category === category;
      const matchesTexture = !texture || product.texture === texture;
      const matchesLength = !length || product.length === length;
      return matchesQuery && matchesCategory && matchesTexture && matchesLength;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [products, query, category, texture, length, sort]);

  function resetFilters() {
    setQuery("");
    setCategory("");
    setTexture("");
    setLength("");
  }

  const filterPanel = (
    <div className="space-y-8">
      <div>
        <label htmlFor="shop-search" className="mb-3 block text-[0.68rem] font-semibold tracking-[0.14em] text-brown-dark uppercase">Search</label>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            id="shop-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pieces"
            className="luxury-input pl-11"
          />
        </div>
      </div>
      <fieldset>
        <legend className="mb-4 text-[0.68rem] font-semibold tracking-[0.14em] text-brown-dark uppercase">Collection</legend>
        <div className="space-y-3">
          {database.categories.filter((category) => category.isActive).map((item) => (
            <label key={item.slug} className="flex cursor-pointer items-center gap-3 text-sm text-muted">
              <input type="radio" name="category" checked={category === item.slug} onChange={() => setCategory(item.slug)} className="accent-[#B99A68]" />
              {item.name}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-4 text-[0.68rem] font-semibold tracking-[0.14em] text-brown-dark uppercase">Texture</legend>
        <div className="space-y-3">
          {HAIR_TEXTURES.map((item) => (
            <label key={item} className="flex cursor-pointer items-center gap-3 text-sm text-muted">
              <input type="radio" name="texture" checked={texture === item} onChange={() => setTexture(item)} className="accent-[#B99A68]" />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-4 text-[0.68rem] font-semibold tracking-[0.14em] text-brown-dark uppercase">Length</legend>
        <div className="grid grid-cols-2 gap-3">
          {HAIR_LENGTHS.map((item) => (
            <label key={item} className="flex cursor-pointer items-center gap-2 text-xs text-muted">
              <input type="radio" name="length" checked={length === item} onChange={() => setLength(item)} className="accent-[#B99A68]" />
              {item.replace(" inches", "")}
            </label>
          ))}
        </div>
      </fieldset>
      <button onClick={resetFilters} className="text-xs font-semibold tracking-[0.12em] text-brown-dark underline underline-offset-4 uppercase">Clear all filters</button>
    </div>
  );

  return (
    <main className="min-h-screen bg-ivory">
      <section className="page-hero border-b border-brown/10">
        <div className="container-luxury">
          <p className="eyebrow">The LORE LUX collection</p>
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_0.55fr] md:items-end">
            <h1 className="section-heading max-w-3xl">Find the hair that feels like you.</h1>
            <p className="text-sm leading-7 text-muted md:text-base">Explore carefully selected luxury wigs and extensions, created for comfort, confidence and effortless beauty.</p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="container-luxury">
          <div className="mb-8 flex items-center justify-between border-b border-brown/10 pb-5">
            <p className="text-xs tracking-[0.08em] text-muted uppercase">{filtered.length} pieces</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-brown-dark uppercase lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
              <div className="relative">
                <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)} className="appearance-none border-0 bg-transparent py-2 pr-7 text-xs font-semibold tracking-[0.08em] text-brown-dark uppercase outline-none">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="newest">Newest</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2" />
              </div>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
            <aside className="hidden lg:block">{filterPanel}</aside>
            <div>
              {filtered.length === 0 ? (
                <div className="border border-brown/10 px-6 py-16 text-center">
                  <p className="font-serif text-3xl text-brown-dark">No pieces match your edit.</p>
                  <p className="mt-3 text-sm text-muted">Adjust the filters or clear your search to explore the full collection.</p>
                  <button onClick={resetFilters} className="luxury-button luxury-button-primary mt-7">Clear filters</button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6">
                    {filtered.slice(0, visibleCount).map((product) => (
                      <ProductCard
                        key={product.id}
                        id={product.slug}
                        name={product.name}
                        price={product.price}
                        texture={product.texture}
                        length={product.length}
                        image={product.images[0]}
                        available={product.isAvailable}
                      />
                    ))}
                  </div>
                  {visibleCount < filtered.length && (
                    <div className="mt-12 text-center">
                      <button onClick={() => setVisibleCount((count) => count + 6)} className="luxury-button luxury-button-secondary">Load more pieces</button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 bg-brown-dark/30 lg:hidden" onClick={() => setFiltersOpen(false)}>
          <div className="ml-auto h-full w-[88%] max-w-sm overflow-y-auto bg-ivory p-6" onClick={(event) => event.stopPropagation()}>
            <div className="mb-8 flex items-center justify-between">
              <p className="font-serif text-2xl text-brown-dark">Refine the edit</p>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X className="h-5 w-5" /></button>
            </div>
            {filterPanel}
            <button onClick={() => setFiltersOpen(false)} className="luxury-button luxury-button-primary mt-8 w-full">View {filtered.length} pieces</button>
          </div>
        </div>
      )}
    </main>
  );
}
