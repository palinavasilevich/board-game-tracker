import { auth } from "@/auth";
import { LoginForm } from "@/src/components/auth/login-form";
import { getSafeCallbackUrl } from "@/src/shared/lib/safe-callback-url";
import { redirect } from "next/navigation";

export default async function LoginPage(props: PageProps<"/login">) {
  const { callbackUrl } = await props.searchParams;
  const safeCallbackUrl = getSafeCallbackUrl(callbackUrl);
  const session = await auth();

  if (session?.user) {
    redirect(safeCallbackUrl);
  }
  return <LoginForm callbackUrl={safeCallbackUrl} />;
}
