import { renderCvPdf } from "@/lib/cv-pdf";
import { profile } from "@/data/profile";

// Builds the CV from src/data/profile.ts on request, so it always matches the site.
export async function GET() {
  const pdf = await renderCvPdf();
  const filename = `${profile.name.replace(/\s+/g, "-")}-CV.pdf`;

  return new Response(pdf as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
