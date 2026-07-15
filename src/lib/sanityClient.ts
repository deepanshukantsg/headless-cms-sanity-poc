import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const sanityClient = createClient({
  projectId: "1ddgdid3",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type SanityHeroTab = {
  order: number;
  label: string;
  eyebrow: string;
  heading: string;
  body: string;
  stat: string;
  statLabel: string;
  accent?: string;
};

export type SanityCaseStudy = {
  order: number;
  category: string;
  metric: string;
  metricLabel: string;
  headline: string;
  body: string;
  image?: SanityImageSource;
  accent?: string;
  overlay?: string;
  link?: string;
};

export async function fetchHeroTabs(): Promise<SanityHeroTab[]> {
  return sanityClient.fetch(
    `*[_type == "heroTab"] | order(order asc){
      order, label, eyebrow, heading, body, stat, statLabel, accent
    }`,
  );
}

export async function fetchCaseStudies(): Promise<SanityCaseStudy[]> {
  return sanityClient.fetch(
    `*[_type == "caseStudy"] | order(order asc){
      order, category, metric, metricLabel, headline, body, image, accent, overlay, link
    }`,
  );
}
