import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-6xl font-bold text-gold">404</h1>
      <p className="mb-6 text-silver-muted">Page not found</p>
      <Button asChild><Link href="/">Back to Home</Link></Button>
    </div>
  );
}
