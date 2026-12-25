import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: CategoryId, m: Messages): string {
  if (cat === "screen-recording") return m.catScreen;
  if (cat === "video-hosting") return m.catHosting;
  if (cat === "ai-video-creation") return m.catAiVideo;
  if (cat === "podcast-production") return m.catPodcast;
  return m.catStreaming;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(unit: RateCard["unit"] | "oss" | "quote", m: Messages): string {
  if (unit === "per_creator") return m.unitPerCreator;
  if (unit === "per_channel") return m.unitPerChannel;
  if (unit === "flat_tier") return m.unitFlatTier;
  if (unit === "oss") return m.modelOss;
  return m.unitQuote;
}
