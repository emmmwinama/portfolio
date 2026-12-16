import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-32">
      <h1 className="font-serif text-5xl sm:text-6xl">Page not found</h1>
      <p className="mt-3 text-muted">
        Nothing lives at this address. Try the{" "}
        <Link href="/" className="prose-link">
          home page
        </Link>{" "}
        instead.
      </p>
    </div>
  );
}
