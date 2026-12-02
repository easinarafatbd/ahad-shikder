export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: "https://ahadshikder.com/",
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
