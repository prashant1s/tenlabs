import type { MetadataRoute } from "next";
import { subjects, companies, baseUrl } from "@/lib/library";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/","/subjects","/companies",...subjects.map(s=>"/subjects/"+s.slug),...companies.map(c=>"/companies/"+c.slug)].map(path=>({url:new URL(path,baseUrl).href}));
}
