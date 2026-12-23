export function generateWhatsAppMessage({
  productName,
  price,
  quantity,
  productUrl,
  customerName = "",
}: {
  productName: string;
  price: string | number;
  quantity: number;
  productUrl: string;
  customerName?: string;
}): string {
  const greeting = customerName ? `Hello, my name is ${customerName}.\n` : "Hello,\n";
  return `${greeting}I am interested in purchasing the following wig:

Product: ${productName}
Price: ₦${price}
Quantity: ${quantity}
Product Link: ${productUrl}

Please let me know the availability and delivery details.`;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "...";
}
