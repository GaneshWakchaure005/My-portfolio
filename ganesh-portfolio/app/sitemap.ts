import type { MetadataRoute } from "next";
import { DEVELOPER_INFO } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: DEVELOPER_INFO.siteUrl }];
}
