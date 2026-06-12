import type { Metadata } from "next";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Şifremi Unuttum — İlaçBilgi",
};

export default function SifremiUnuttumPage() {
  return <ForgotPasswordForm />;
}
