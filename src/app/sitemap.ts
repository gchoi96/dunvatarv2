import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dunvatar.xyz/",
      lastModified: new Date(),
    },
    {
      url: "https://dunvatar.xyz/list",
      lastModified: new Date(),
    },
    {
      url: "https://dunvatar.xyz/create",
      lastModified: new Date(),
    },
    {
      url: "https://dunvatar.xyz/util",
      lastModified: new Date(),
    },
    {
      url: "https://dunvatar.xyz/util/reinforce",
      lastModified: new Date(),
    },
  ];
}
