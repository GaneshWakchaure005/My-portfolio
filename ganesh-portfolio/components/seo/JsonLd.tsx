import { DEVELOPER_INFO, SOCIAL_IMAGE } from "@/lib/constants";
import { PROJECTS } from "@/lib/projects";

export function JsonLd() {
  const siteUrl = DEVELOPER_INFO.siteUrl;
  const personId = `${siteUrl}#ganesh-wakchaure`;
  const websiteId = `${siteUrl}#website`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: DEVELOPER_INFO.name,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}#profile`,
        url: siteUrl,
        name: `${DEVELOPER_INFO.name}’s portfolio`,
        isPartOf: { "@id": websiteId },
        mainEntity: {
          "@type": "Person",
          "@id": personId,
          name: DEVELOPER_INFO.name,
          url: siteUrl,
          jobTitle: "Full Stack Developer",
          image: new URL(SOCIAL_IMAGE.url, siteUrl).href,
          description: DEVELOPER_INFO.bio,
          sameAs: [
            DEVELOPER_INFO.github,
            DEVELOPER_INFO.linkedin,
            DEVELOPER_INFO.instagram,
          ],
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}#projects`,
        name: "Featured Projects",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.shortDescription,
            url: project.liveUrl || project.githubUrl,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
