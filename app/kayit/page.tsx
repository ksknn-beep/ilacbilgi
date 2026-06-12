import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Ücretsiz Kaydol — İlaçBilgi",
};

export default function KayitPage() {
  return <AuthForm mode="register" />;
}
