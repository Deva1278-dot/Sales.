import { WHATSAPP_NUMBER } from "@/lib/constants";

interface OrderMessageParams {
  productName: string;
  quantity: number;
  color: string;
  notes?: string;
  productUrl?: string;
}

export function buildWhatsAppOrderMessage({
  productName,
  quantity,
  color,
  notes,
  productUrl,
}: OrderMessageParams): string {
  const lines = [
    "Hello Devadharshan,",
    "",
    "I would like to order",
    "",
    `Product: ${productName}`,
    `Colour: ${color}`,
    `Quantity: ${quantity}`,
  ];

  if (notes?.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }

  if (productUrl) {
    lines.push("", `Link: ${productUrl}`);
  }

  lines.push("", "Please confirm stock.");

  return lines.join("\n");
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}

export function getGeneralWhatsAppUrl(): string {
  return getWhatsAppUrl(
    "Hello Devadharshan,\n\nI am interested in wholesale saree orders. Please share your latest catalogue."
  );
}
