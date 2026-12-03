import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  // Portón temporal de "sitio en construcción". Se activa solo si existe
  // SITE_PIN en las variables de entorno — para lanzar de verdad, alcanza
  // con borrar SITE_PIN y SITE_UNLOCK_TOKEN en Vercel, sin tocar código.
  if (process.env.SITE_PIN) {
    const path = request.nextUrl.pathname;
    const desbloqueado = request.cookies.get("site_unlock")?.value === process.env.SITE_UNLOCK_TOKEN;

    if (!desbloqueado && path !== "/acceso-restringido") {
      const url = request.nextUrl.clone();
      url.pathname = "/acceso-restringido";
      // Conservar la query (ej. el token_hash de /auth/confirm) para que un
      // link de mail siga funcionando después de ingresar el PIN.
      url.search = `?next=${encodeURIComponent(path + request.nextUrl.search)}`;
      return NextResponse.redirect(url);
    }
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Corre en todas las rutas menos assets estáticos, para poder
     * refrescar la sesión en cualquier página.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
