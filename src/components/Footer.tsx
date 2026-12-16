import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 flex flex-wrap justify-between gap-4 border-t border-rule py-8 text-sm text-muted">
      <p>
        {profile.name}, {profile.location}
      </p>
      <p>
        Last updated <Updated />
      </p>
    </footer>
  );
}

// Build date, cached at build time (required with cacheComponents).
async function Updated() {
  "use cache";
  return <>{new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</>;
}
