import { Link } from "wouter";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 lg:px-8 py-24">
        <div className="max-w-md text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-orange mb-4">
            Error 404
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            This page wandered off.
          </h1>
          <p className="text-base text-foreground/55 leading-relaxed mb-8">
            The page you're looking for doesn't exist or may have moved. Let's get
            you back to solid ground.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center text-sm font-semibold px-6 py-3 rounded bg-foreground text-background hover:bg-foreground/85 transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
