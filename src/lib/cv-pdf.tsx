import { Children } from "react";
import { Document, Font, Link, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import * as data from "@/data/profile";

/**
 * The PDF's built-in fonts only map plain characters back to text, so dashes,
 * bullets and curly quotes come out as "?" when an applicant tracking system
 * reads the file. Swap them for plain equivalents before rendering.
 */
const plain = (str: string) =>
  str
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u00b7\u2022]/g, ",")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/\u00a0/g, " ")
    .replace(/ ,/g, ",");
const clean = <T,>(value: T): T => JSON.parse(JSON.stringify(value), (_k, v) => (typeof v === "string" ? plain(v) : v));

const { credentials, education, experience, profile, projects, site, skills } = clean({
  credentials: data.credentials,
  education: data.education,
  experience: data.experience,
  profile: data.profile,
  projects: data.projects,
  site: data.site,
  skills: data.skills,
});

/**
 * Builds the downloadable CV from the site's data (src/data/profile.ts).
 * Only what's in that file can appear here: there are no referees, phone
 * number or postal address in it, so none can leak into the PDF.
 */

// Wrap whole words; no "applica-tions" style hyphenation.
Font.registerHyphenationCallback((word) => [word]);

const ink = "#1c1b19";
const muted = "#67645d";
const rule = "#d9d5cb";
const accent = "#2c6449";

const s = StyleSheet.create({
  page: { paddingTop: 38, paddingBottom: 38, paddingHorizontal: 46, fontFamily: "Helvetica", fontSize: 9.5, color: ink, lineHeight: 1.45 },
  name: { fontFamily: "Times-Bold", fontSize: 24, lineHeight: 1.2, letterSpacing: -0.3 },
  role: { marginTop: 4, fontSize: 11, color: muted },
  contacts: { marginTop: 8, flexDirection: "row", flexWrap: "wrap", fontSize: 9 },
  contact: { color: accent, textDecoration: "none", marginRight: 12 },
  section: { marginTop: 13 },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8.5,
    color: accent,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    paddingBottom: 4,
    marginBottom: 7,
    borderBottomWidth: 0.75,
    borderBottomColor: rule,
  },
  item: { marginBottom: 7 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  strong: { fontFamily: "Helvetica-Bold" },
  meta: { color: muted, fontSize: 8.5 },
  bullet: { flexDirection: "row", marginTop: 2, paddingRight: 8 },
  dot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: accent, marginTop: 5.5, marginRight: 7 },
  grow: { flex: 1 },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  // Keep the heading on the same page as the first entry under it.
  const [first, ...rest] = Children.toArray(children).flat();
  return (
    <View style={s.section}>
      <View wrap={false}>
        <Text style={s.sectionTitle}>{title}</Text>
        {first}
      </View>
      {rest}
    </View>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <View style={s.bullet}>
      <View style={s.dot} />
      <Text style={s.grow}>{children}</Text>
    </View>
  );
}

function CvDocument() {
  const featured = projects.filter((p) => p.featured);
  const links = [
    { label: profile.email, href: `mailto:${profile.email}` },
    ...profile.socials
      .filter((x) => x.label !== "Zindi")
      .map((x) => ({ label: x.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: x.href })),
    ...(site.url.startsWith("http://localhost") ? [] : [{ label: site.url.replace(/^https?:\/\//, ""), href: site.url }]),
  ];

  return (
    <Document title={`${profile.name} - CV`} author={profile.name} subject={`CV of ${profile.name}, ${profile.role}`} language="en-GB">
      <Page size="A4" style={s.page}>
        <View>
          <Text style={s.name}>{profile.name}</Text>
          <Text style={s.role}>
            {profile.role}, {profile.location}
          </Text>
          <View style={s.contacts}>
            {links.map((l) => (
              <Link key={l.href} src={l.href} style={s.contact}>
                {l.label}
              </Link>
            ))}
          </View>
        </View>

        <Section title="Summary">
          <Text>{profile.cvSummary}</Text>
        </Section>

        <Section title="Work experience">
          {experience.map((job) => (
            <View key={`${job.company}-${job.start}`} style={s.item} wrap={false}>
              <View style={s.row}>
                <Text style={s.strong}>{job.role}</Text>
                <Text style={s.meta}>
                  {job.start} - {job.end}
                </Text>
              </View>
              <Text style={s.meta}>
                {job.company}
                {job.location ? `, ${job.location}` : ""}
              </Text>
              {job.highlights.map((h) => (
                <Bullet key={h}>{h}</Bullet>
              ))}
            </View>
          ))}
        </Section>

        <Section title="Selected projects">
          {featured.map((p) => (
            <View key={p.slug} style={{ marginBottom: 6 }} wrap={false}>
              <Text>
                <Text style={s.strong}>{p.title}</Text>
                <Text style={s.meta}>
                  {"  "}
                  {p.category}
                  {p.status ? `, ${p.status}` : ""}
                </Text>
              </Text>
              <Text>{p.tagline}</Text>
              <Text style={s.meta}>{p.stack.join(", ")}</Text>
            </View>
          ))}
        </Section>

        <Section title="Education">
          {education.map((e) => (
            <View key={e.school} style={s.item} wrap={false}>
              <View style={s.row}>
                <Text style={s.strong}>{e.degree}</Text>
                <Text style={s.meta}>{e.years}</Text>
              </View>
              <Text style={s.meta}>{e.school}</Text>
              {e.note && <Bullet>{e.note}</Bullet>}
            </View>
          ))}
        </Section>

        <Section title="Certifications and awards">
          {credentials.map((c) => (
            <View key={c.title} style={[s.row, { marginBottom: 3 }]} wrap={false}>
              <Text style={[s.grow, { paddingRight: 12 }]}>
                <Text style={c.kind === "Award" ? s.strong : undefined}>{c.title}</Text>
                <Text style={s.meta}>, {c.issuer}</Text>
                {c.href ? (
                  <Text style={s.meta}>
                    {" | "}
                    <Link src={c.href} style={{ color: accent, textDecoration: "none" }}>
                      verify
                    </Link>
                  </Text>
                ) : null}
              </Text>
              <Text style={s.meta}>{c.year}</Text>
            </View>
          ))}
        </Section>

        <Section title="Skills">
          {skills.map((g) => (
            <View key={g.group} style={[s.row, { justifyContent: "flex-start", marginBottom: 2 }]} wrap={false}>
              <Text style={[s.strong, { width: 100 }]}>{g.group}</Text>
              <Text style={s.grow}>{g.items.join(", ")}</Text>
            </View>
          ))}
        </Section>

      </Page>
    </Document>
  );
}

/** Renders the CV to PDF bytes. */
export async function renderCvPdf(): Promise<Uint8Array> {
  const buf = await renderToBuffer(<CvDocument />);
  return new Uint8Array(buf);
}
