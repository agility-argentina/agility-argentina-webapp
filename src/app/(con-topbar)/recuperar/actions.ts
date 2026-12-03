"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function pedirRecuperacion(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    redirect(`/recuperar?error=${encodeURIComponent("Ingresá tu email.")}`);
  }

  const supabase = await createClient();
  // El link del mail lo arma la plantilla "Reset Password" de Supabase
  // (apunta a /auth/confirm con token_hash), así que no hace falta redirectTo.
  const { error } = await supabase.auth.resetPasswordForEmail(email);

  // Solo se informa el límite de envíos; para cualquier otro caso se muestra
  // el mismo mensaje exista o no la cuenta, para no revelar qué mails están
  // registrados.
  if (error?.status === 429) {
    redirect(
      `/recuperar?error=${encodeURIComponent("Se pidieron demasiados mails. Esperá unos minutos y probá de nuevo.")}`
    );
  }

  redirect("/recuperar?enviado=1");
}
