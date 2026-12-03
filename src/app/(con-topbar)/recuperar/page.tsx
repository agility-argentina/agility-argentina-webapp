import Link from "next/link";
import { pedirRecuperacion } from "./actions";

export default async function RecuperarPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; enviado?: string }>;
}) {
  const { error, enviado } = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm bg-white rounded-lg border border-slate-200 shadow-sm p-6">
        <h1 className="text-xl font-semibold text-blue-900">Recuperar contraseña</h1>

        {enviado ? (
          <p className="mt-4 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-3 py-2">
            Si el email corresponde a una cuenta, te mandamos un link para elegir una contraseña nueva.
            Revisá también la carpeta de spam.
          </p>
        ) : (
          <>
            <p className="mt-1 text-sm text-slate-500">
              Ingresá el email de tu cuenta y te mandamos un link para elegir una contraseña nueva.
            </p>

            {error && (
              <p className="mt-4 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded px-3 py-2">
                {error}
              </p>
            )}

            <form action={pedirRecuperacion} className="mt-5 space-y-4">
              <label className="block">
                <span className="block text-sm mb-1 text-slate-700">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600"
                />
              </label>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded px-4 py-2.5 transition-colors"
              >
                Enviar link
              </button>
            </form>
          </>
        )}

        <p className="mt-5 text-sm text-center">
          <Link href="/login" className="text-blue-700 hover:underline">
            Volver a ingresar
          </Link>
        </p>
      </div>
    </main>
  );
}
