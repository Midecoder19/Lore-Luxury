"use client";

import { FormEvent, useState } from "react";
import { Plus, Search, Edit2, Trash2, Upload } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";
import { compressBrowserImage, DemoProduct, formatDemoPrice } from "@/lib/demo-store";
import { toast } from "@/components/ui/toast";

const TEXTURES = ["Straight", "Body Wave", "Water Wave", "Deep Wave", "Curly", "Kinky"];
const LENGTHS = ["10 inches", "12 inches", "14 inches", "16 inches", "18 inches", "20 inches", "22 inches", "24 inches", "26 inches", "28 inches", "30 inches"];

const emptyProduct = (): Omit<DemoProduct, "id" | "createdAt" | "updatedAt"> => ({
  name: "",
  slug: "",
  description: "",
  shortDescription: "",
  price: 0,
  compareAtPrice: undefined,
  images: [],
  category: "",
  hairType: "Virgin Hair",
  texture: "Straight",
  length: "24 inches",
  colour: "Natural Black",
  density: "150%",
  laceType: "HD Lace",
  stockQuantity: 0,
  isAvailable: true,
  isFeatured: false,
  isBestSeller: false,
  isPublished: true,
});

export default function ProductsPage() {
  const { database, update } = useDemoStore();
  const [editing, setEditing] = useState<DemoProduct | null>(null);
  const [form, setForm] = useState(emptyProduct());
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [uploading, setUploading] = useState(false);

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function slugify(value: string) {
    return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  async function uploadImages(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    try {
      const images: string[] = [];
      for (const file of Array.from(files)) {
        const dataUrl = await compressBrowserImage(file);
        images.push(dataUrl);
      }
      setForm((current) => ({ ...current, images: [...current.images, ...images].slice(0, 5) }));
      toast.success("Demo images added");
    } catch (error) {
      toast.error("Image upload failed", { description: error instanceof Error ? error.message : "Please try again." });
    } finally {
      setUploading(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.category || form.price <= 0) {
      toast.error("Complete the required product fields");
      return;
    }
    if (form.images.length === 0) {
      toast.error("Add at least one product image");
      return;
    }

    const timestamp = new Date().toISOString();
    const slug = form.slug.trim() ? slugify(form.slug) : slugify(form.name);
    const duplicate = database.products.some((product) => product.slug === slug && product.id !== editing?.id);
    if (duplicate) {
      toast.error("A product with this slug already exists");
      return;
    }

    const product: DemoProduct = {
      ...form,
      id: editing?.id || `product-${Date.now()}`,
      slug,
      compareAtPrice: form.compareAtPrice || undefined,
      isAvailable: form.stockQuantity > 0,
      createdAt: editing?.createdAt || timestamp,
      updatedAt: timestamp,
    };

    const products = editing
      ? database.products.map((item) => item.id === editing.id ? product : item)
      : [product, ...database.products];
    if (!update({ ...database, products })) {
      toast.error("Storage unavailable", { description: "LocalStorage quota or privacy settings may be blocking changes." });
      return;
    }
    toast.success(editing ? "Product updated" : "Product created");
    setEditing(null);
    setForm(emptyProduct());
  }

  function removeProduct(id: string) {
    if (!confirm("Delete this demo product?")) return;
    if (!update({ ...database, products: database.products.filter((product) => product.id !== id) })) {
      toast.error("Could not delete product");
      return;
    }
    toast.success("Product deleted");
  }

  const filtered = database.products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) &&
    (!categoryFilter || product.category === categoryFilter)
  );

  return (
    <div className="container-luxury py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div><p className="eyebrow">Demo catalogue</p><h1 className="mt-3 font-serif text-4xl text-brown-dark">Product Management</h1></div>
        <button onClick={() => { setEditing(null); setForm(emptyProduct()); }} className="luxury-button luxury-button-primary"><Plus className="h-4 w-4" /> Add product</button>
      </div>

      <form onSubmit={submit} className="admin-card mb-8 p-6 md:p-8">
        <h2 className="mb-6 font-serif text-2xl text-brown-dark">{editing ? "Edit Product" : "Create Product"}</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <label className="text-sm text-brown-dark">Product name<input value={form.name} onChange={(event) => setField("name", event.target.value)} className="luxury-input mt-2" /></label>
          <label className="text-sm text-brown-dark">Slug<input value={form.slug} onChange={(event) => setField("slug", event.target.value)} className="luxury-input mt-2" placeholder="auto-generated" /></label>
          <label className="text-sm text-brown-dark">Price (NGN)<input type="number" value={form.price || ""} onChange={(event) => setField("price", Number(event.target.value))} className="luxury-input mt-2" /></label>
          <label className="text-sm text-brown-dark">Compare at price<input type="number" value={form.compareAtPrice || ""} onChange={(event) => setField("compareAtPrice", event.target.value ? Number(event.target.value) : undefined)} className="luxury-input mt-2" /></label>
          <label className="text-sm text-brown-dark">Category<select value={form.category} onChange={(event) => setField("category", event.target.value)} className="luxury-input mt-2"><option value="">Select category</option>{database.categories.filter((category) => category.isActive).map((category) => <option key={category.id} value={category.slug}>{category.name}</option>)}</select></label>
          <label className="text-sm text-brown-dark">Stock quantity<input type="number" value={form.stockQuantity} onChange={(event) => setField("stockQuantity", Math.max(0, Number(event.target.value)))} className="luxury-input mt-2" /></label>
          <label className="text-sm text-brown-dark">Hair type<select value={form.hairType} onChange={(event) => setField("hairType", event.target.value)} className="luxury-input mt-2">{["Virgin Hair", "Remy Hair", "Synthetic"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm text-brown-dark">Texture<select value={form.texture} onChange={(event) => setField("texture", event.target.value)} className="luxury-input mt-2">{TEXTURES.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm text-brown-dark">Length<select value={form.length} onChange={(event) => setField("length", event.target.value)} className="luxury-input mt-2">{LENGTHS.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm text-brown-dark">Colour<input value={form.colour} onChange={(event) => setField("colour", event.target.value)} className="luxury-input mt-2" /></label>
          <label className="text-sm text-brown-dark">Density<select value={form.density} onChange={(event) => setField("density", event.target.value)} className="luxury-input mt-2">{["130%", "150%", "180%", "200%", "250%"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-sm text-brown-dark">Lace type<select value={form.laceType} onChange={(event) => setField("laceType", event.target.value)} className="luxury-input mt-2">{["Swiss Lace", "HD Lace", "Transparent Lace", "No Lace"].map((value) => <option key={value}>{value}</option>)}</select></label>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <label className="text-sm text-brown-dark">Short description<textarea value={form.shortDescription} onChange={(event) => setField("shortDescription", event.target.value)} rows={2} className="luxury-input mt-2" /></label>
          <label className="text-sm text-brown-dark">Full description<textarea value={form.description} onChange={(event) => setField("description", event.target.value)} rows={4} className="luxury-input mt-2" /></label>
        </div>
        <div className="mt-5">
          <label className="inline-flex cursor-pointer items-center gap-2 border border-brown/20 px-4 py-3 text-sm text-brown-dark"><Upload className="h-4 w-4" /> {uploading ? "Compressing…" : "Upload demo images"}<input type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => uploadImages(event.target.files)} /></label>
          {form.images.length > 0 && <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-5">{form.images.map((image, index) => <div key={`${image.slice(0, 20)}-${index}`} className="relative"><img src={image} alt={`Product preview ${index + 1}`} className="aspect-square w-full object-cover" /><button type="button" onClick={() => setForm((current) => ({ ...current, images: current.images.filter((_, itemIndex) => itemIndex !== index) }))} className="absolute right-1 top-1 bg-white px-2 py-1 text-xs">Remove</button></div>)}</div>}
        </div>
        <div className="mt-6 flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isFeatured} onChange={(event) => setField("isFeatured", event.target.checked)} /> Featured</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isBestSeller} onChange={(event) => setField("isBestSeller", event.target.checked)} /> Bestseller</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isPublished} onChange={(event) => setField("isPublished", event.target.checked)} /> Published</label>
        </div>
        <div className="mt-6 flex gap-3"><button type="submit" className="luxury-button luxury-button-primary">{editing ? "Save changes" : "Create product"}</button>{editing && <button type="button" onClick={() => { setEditing(null); setForm(emptyProduct()); }} className="luxury-button luxury-button-secondary">Cancel</button>}</div>
      </form>

      <div className="admin-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-brown/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" className="luxury-input pl-9 sm:w-64" /></div>
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="luxury-input sm:w-52"><option value="">All categories</option>{database.categories.map((category) => <option key={category.id} value={category.slug}>{category.name}</option>)}</select>
        </div>
        <div className="overflow-x-auto"><table className="admin-table"><thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>
          {filtered.map((product) => <tr key={product.id}><td><img src={product.images[0] || "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&q=80"} alt={product.name} className="h-16 w-16 object-cover" /></td><td className="font-semibold">{product.name}</td><td>{database.categories.find((category) => category.slug === product.category)?.name || product.category}</td><td>{formatDemoPrice(product.price)}</td><td>{product.stockQuantity}</td><td>{product.isPublished ? "Published" : "Unpublished"}</td><td><div className="flex gap-2"><button onClick={() => { setEditing(product); setForm({ ...product }); }} aria-label={`Edit ${product.name}`} className="p-2"><Edit2 className="h-4 w-4" /></button><button onClick={() => removeProduct(product.id)} aria-label={`Delete ${product.name}`} className="p-2"><Trash2 className="h-4 w-4" /></button></div></td></tr>)}
          {filtered.length === 0 && <tr><td colSpan={7} className="py-10 text-center text-muted">No products found.</td></tr>}
        </tbody></table></div>
      </div>
    </div>
  );
}
