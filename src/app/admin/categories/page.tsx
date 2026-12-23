"use client";

import { FormEvent, useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { useDemoStore } from "@/hooks/use-demo-store";
import { DemoCategory } from "@/lib/demo-store";
import { toast } from "@/components/ui/toast";

export default function CategoriesPage() {
  const { database, update } = useDemoStore();
  const [editing, setEditing] = useState<DemoCategory | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [image, setImage] = useState("");

  function openEdit(category: DemoCategory) {
    setEditing(category);
    setName(category.name);
    setSlug(category.slug);
    setDescription(category.description);
    setIsActive(category.isActive);
    setImage(category.image);
  }

  function reset() {
    setEditing(null);
    setName("");
    setSlug("");
    setDescription("");
    setIsActive(true);
    setImage("");
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) return toast.error("Category name is required");
    const cleanSlug = (slug || name).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (database.categories.some((category) => category.slug === cleanSlug && category.id !== editing?.id)) {
      return toast.error("Category slug already exists");
    }
    const category: DemoCategory = {
      id: editing?.id || `category-${Date.now()}`,
      name: name.trim(),
      slug: cleanSlug,
      description: description.trim(),
      image,
      isActive,
      createdAt: editing?.createdAt || new Date().toISOString(),
    };
    const categories = editing
      ? database.categories.map((item) => item.id === editing.id ? category : item)
      : [category, ...database.categories];
    if (editing && editing.slug !== cleanSlug) {
      database.products.forEach((product) => {
        if (product.category === editing.slug) product.category = cleanSlug;
      });
    }
    if (!update({ ...database, categories })) return toast.error("Could not save category");
    toast.success(editing ? "Category updated" : "Category created");
    reset();
  }

  function removeCategory(category: DemoCategory) {
    if (!confirm("Delete this category?")) return;
    const affected = database.products.filter((product) => product.category === category.slug).length;
    if (affected > 0 && !confirm(`${affected} products use this category. Delete category anyway?`)) return;
    if (!update({ ...database, categories: database.categories.filter((item) => item.id !== category.id) })) return toast.error("Could not delete category");
    toast.success("Category deleted");
  }

  return (
    <div className="container-luxury py-8">
      <div className="mb-8 flex items-end justify-between"><div><p className="eyebrow">Demo collections</p><h1 className="mt-3 font-serif text-4xl text-brown-dark">Category Management</h1></div><button onClick={reset} className="luxury-button luxury-button-primary"><Plus className="h-4 w-4" /> Add category</button></div>
      <form onSubmit={submit} className="admin-card mb-8 grid gap-5 p-6 md:grid-cols-2">
        <label className="text-sm">Name<input value={name} onChange={(event) => setName(event.target.value)} className="luxury-input mt-2" /></label>
        <label className="text-sm">Slug<input value={slug} onChange={(event) => setSlug(event.target.value)} className="luxury-input mt-2" placeholder="auto-generated" /></label>
        <label className="text-sm md:col-span-2">Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="luxury-input mt-2" /></label>
        <label className="text-sm md:col-span-2">Cover image URL<input value={image} onChange={(event) => setImage(event.target.value)} className="luxury-input mt-2" /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} /> Active</label>
        <div className="flex gap-3 md:justify-end"><button type="submit" className="luxury-button luxury-button-primary">{editing ? "Save category" : "Create category"}</button>{editing && <button type="button" onClick={reset} className="luxury-button luxury-button-secondary">Cancel</button>}</div>
      </form>
      <div className="admin-card overflow-hidden"><div className="overflow-x-auto"><table className="admin-table"><thead><tr><th>Image</th><th>Name</th><th>Slug</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {database.categories.map((category) => <tr key={category.id}><td>{category.image ? <img src={category.image} alt={category.name} className="h-16 w-16 object-cover" /> : "-"}</td><td className="font-semibold">{category.name}</td><td>{category.slug}</td><td>{category.isActive ? "Active" : "Inactive"}</td><td><div className="flex gap-2"><button onClick={() => openEdit(category)} aria-label={`Edit ${category.name}`} className="p-2"><Edit2 className="h-4 w-4" /></button><button onClick={() => removeCategory(category)} aria-label={`Delete ${category.name}`} className="p-2"><Trash2 className="h-4 w-4" /></button></div></td></tr>)}
        {database.categories.length === 0 && <tr><td colSpan={5} className="py-10 text-center text-muted">No categories yet.</td></tr>}
      </tbody></table></div></div>
    </div>
  );
}
