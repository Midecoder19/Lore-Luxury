"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/components/ui/toast";
import { Check } from "lucide-react";
import { createDemoOrder, formatDemoPrice } from "@/lib/demo-store";
import { useDemoStore } from "@/hooks/use-demo-store";

const schema = z.object({
  fullName: z.string().trim().min(2),
  phone: z.string().trim().min(7).regex(/^\+?[0-9][0-9\s-]{5,18}[0-9]$/),
  email: z.string().email().optional().or(z.literal("")),
  product: z.string().min(1),
  quantity: z.number().int().positive().max(100),
  deliveryLocation: z.string().trim().min(5),
  additionalInstructions: z.string().optional(),
});

export function OrderForm() {
  const { database } = useDemoStore();
  const params = useSearchParams();
  const [reference, setReference] = useState("");
  const products = database.products.filter((product) => product.isPublished);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      product: "",
      quantity: 1,
      deliveryLocation: "",
      additionalInstructions: "",
    },
  });

  useEffect(() => {
    const productId = params.get("product");
    const quantity = Number(params.get("quantity") || "1");
    if (productId) setValue("product", productId);
    if (quantity > 0) setValue("quantity", quantity);
  }, [params, setValue]);

  async function onSubmit(data: z.infer<typeof schema>) {
    const product = products.find((item) => item.id === data.product);
    if (!product) {
      toast.error("Selected product is unavailable");
      return;
    }
    if (!product.isAvailable || data.quantity > product.stockQuantity) {
      toast.error("Insufficient stock", { description: `Only ${product.stockQuantity} units are available.` });
      return;
    }
    const order = createDemoOrder({
      customerName: data.fullName,
      customerPhone: data.phone,
      customerEmail: data.email || "",
      deliveryLocation: data.deliveryLocation,
      additionalInstructions: data.additionalInstructions || "",
      products: [{
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: data.quantity,
      }],
    });
    if (!order) {
      toast.error("Could not save order", { description: "LocalStorage storage may be full or unavailable." });
      return;
    }
    setReference(order.orderReference);
    reset();
  }

  if (reference) {
    return (
      <div className="border border-brown/15 bg-white px-6 py-14 text-center md:px-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center bg-champagne text-brown-dark"><Check className="h-5 w-5" /></div>
        <p className="eyebrow mt-6">Demo enquiry received</p>
        <h2 className="mt-5 font-serif text-3xl text-brown-dark">Your order reference is {reference}</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">The order is saved in this browser for demo purposes. No payment has been requested or processed.</p>
        {database.settings.whatsappNumber && (
          <a
            href={`https://wa.me/${database.settings.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Hello LORE LUX, I submitted demo order ${reference}. Please confirm availability and delivery.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button luxury-button-primary mt-8"
          >
            Continue on WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7 border border-brown/15 bg-white p-6 md:p-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="text-sm">Full Name<input {...register("fullName")} className="luxury-input mt-2" />{errors.fullName && <p className="mt-1 text-xs">{errors.fullName.message}</p>}</label>
        <label className="text-sm">Phone Number<input {...register("phone")} className="luxury-input mt-2" />{errors.phone && <p className="mt-1 text-xs">{errors.phone.message}</p>}</label>
      </div>
      <label className="block text-sm">Email Address (Optional)<input type="email" {...register("email")} className="luxury-input mt-2" />{errors.email && <p className="mt-1 text-xs">{errors.email.message}</p>}</label>
      <label className="block text-sm">Select Product<select {...register("product")} className="luxury-input mt-2"><option value="">Choose a product</option>{products.map((product) => <option key={product.id} value={product.id}>{product.name} — {formatDemoPrice(product.price)}</option>)}</select>{errors.product && <p className="mt-1 text-xs">{errors.product.message}</p>}</label>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="text-sm">Quantity<input type="number" min="1" max="100" {...register("quantity", { valueAsNumber: true })} className="luxury-input mt-2" />{errors.quantity && <p className="mt-1 text-xs">{errors.quantity.message}</p>}</label>
        <label className="text-sm">Delivery Location<input {...register("deliveryLocation")} className="luxury-input mt-2" />{errors.deliveryLocation && <p className="mt-1 text-xs">{errors.deliveryLocation.message}</p>}</label>
      </div>
      <label className="block text-sm">Additional Instructions<textarea {...register("additionalInstructions")} rows={3} className="luxury-input mt-2" /></label>
      <p className="text-xs text-muted">No online payment is required. This is a LocalStorage demo order.</p>
      <button type="submit" disabled={isSubmitting} className="luxury-button luxury-button-primary w-full">{isSubmitting ? "Saving demo order…" : "Place order enquiry"}</button>
    </form>
  );
}
