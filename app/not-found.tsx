import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-dawn-hero">
      <div className="bg-grain absolute inset-0 opacity-[0.10]" aria-hidden="true" />
      <div className="container-site relative text-center">
        <span className="accent-line mx-auto mb-5" aria-hidden="true" />
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-h1">
          This page didn’t catch the sun.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-white/85">
          The page you’re looking for can’t be found. Let’s get you back on track.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" size="lg" icon="arrow-right">
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  );
}
