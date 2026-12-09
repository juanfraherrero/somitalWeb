import site from "@/data/site.json";

// El número se toma de la variable de entorno; si no está definida se usa el del footer
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WTP_NUMBER || site.whatsappNumber;

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

// El link real de la comunidad lo resuelve el servidor en /unirme (ver src/app/unirme/route.js)
export const communityLink = () => "/unirme";
