import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Giriş Yap — İlaçBilgi",
};

export default function GirisPage() {
  return <AuthForm mode="login" />;
}
