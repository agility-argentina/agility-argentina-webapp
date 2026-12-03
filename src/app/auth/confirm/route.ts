import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

// Destino del link de los mails de Supabase (plantilla "Reset Password").
// Se usa token_hash + verifyOtp en vez del ?code= de PKCE para que el link
// funcione aunque se abra en otro dispositivo o navegador que el que lo pidió.
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const nextParam = searchParams.get("next") ?? "/";
  // Solo rutas internas, para que el link no pueda mandar a otro sitio.
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/";

  if (tokenHash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      return NextResponse.redirect(new URL(next, request.url));
    }
  }

  const url = new URL("/recuperar", request.url);
  url.searchParams.set("error", "El link venció o ya se usó. Pedí uno nuevo.");
  return NextResponse.redirect(url);
}
