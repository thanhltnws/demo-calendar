import type { Metadata } from "next";
import Link from "next/link";
import DocumentUploadCard from "@/components/Onboarding/DocumentUploadCard";

export const metadata: Metadata = {
  title: "Document Upload Demo",
  description: "Vendor onboarding document upload with live image/PDF preview",
};

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="text-sm text-surface-muted hover:text-foreground">
          ← Back to calendar demo
        </Link>

        <h1 className="mt-4 text-xl font-bold text-foreground sm:text-2xl">Document Upload</h1>
        <p className="text-sm text-surface-muted">
          Figma: Vendor Portal onboarding — Proof of identity
        </p>

        <div className="mt-6">
          <DocumentUploadCard />
        </div>
      </div>
    </div>
  );
}
