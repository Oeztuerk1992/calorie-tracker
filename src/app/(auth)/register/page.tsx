import { AuthForm } from "@/components/features/auth-form";
import { register } from "../actions";

export default function RegisterPage() {
  return <AuthForm mode="register" action={register} />;
}
