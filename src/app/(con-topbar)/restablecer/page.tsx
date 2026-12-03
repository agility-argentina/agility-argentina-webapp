import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CambiarPassword } from "@/components/cambiar-password";

// Adonde llega el link del mail de recuperación, ya con la sesión iniciada
// por /auth/confirm.
export default async function RestablecerPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; ok?: string }>;
}) {
  const { error, ok } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/recuperar?error=${encodeURIComponent("El link venció o ya se usó. Pedí uno nuevo.")}`);
  }

  const { data: cuenta } = await supabase.from("cuentas").select("rol").eq("user_id", user.id).single();
  const panel = cuenta?.rol === "admin" ? "/panel/admin" : "/panel/grupo";

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <CambiarPassword volver="/restablecer" error={error} ok={ok} />
        {ok && (
          <p className="mt-4 text-sm text-center">
            <Link href={panel} className="text-blue-700 hover:underline">
              Ir a mi panel
            </Link>
          </p>
        )}
      </div>
    </main>
  );
}
