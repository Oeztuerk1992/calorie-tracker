import { AuthForm } from "@/components/features/auth-form";
import { login } from "../actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const initialError =
    error === "confirm"
      ? "Bestätigung fehlgeschlagen oder Link abgelaufen. Bitte erneut anmelden oder registrieren."
      : null;

  return <AuthForm mode="login" action={login} initialError={initialError} />;
}
