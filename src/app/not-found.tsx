import Link from "next/link";
import { Serif } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="relative isolate mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-4 pt-24 text-center">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <p className="font-serif text-[10rem] italic leading-none text-accent sm:text-[14rem]">404</p>
      <h1 className="mt-4 text-3xl font-medium sm:text-4xl">
        This page doesn&apos;t exist, <Serif>but my work does.</Serif>
      </h1>
      <Link href="/#work" className="mt-10 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-[1.03]">
        See selected work
      </Link>
    </div>
  );
}
