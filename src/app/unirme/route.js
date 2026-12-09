import { NextResponse } from "next/server";
import { whatsappLink } from "@/lib/whatsapp";

// Se resuelve en cada request para que rotar el link solo requiera cambiar la variable de entorno
export const dynamic = "force-dynamic";

// El link de invitación vive solo en el servidor: así no queda en el HTML, el bundle ni el repo,
// y los bots que buscan "chat.whatsapp.com" en las páginas no lo encuentran
export function GET() {
  const target =
    process.env.WHATSAPP_COMMUNITY_URL ||
    whatsappLink("¡Hola Somital! Quiero sumarme a la comunidad de trekking de WhatsApp.");

  const response = NextResponse.redirect(target, 307);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}
