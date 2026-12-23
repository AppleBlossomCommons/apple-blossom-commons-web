import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AtAGlance } from "@/components/district/AtAGlance";
import { DistrictFeatureSection } from "@/components/district/DistrictFeatureSection";
import { DistrictStories } from "@/components/district/DistrictStories";
import { DistrictHero } from "@/components/district/DistrictHero";
import { MasterplanMaps } from "@/components/district/MasterplanMaps";
import { NextDistrict } from "@/components/district/NextDistrict";
import { WhatsPlannedHere } from "@/components/district/WhatsPlannedHere";
import { ResearchCallout } from "@/components/research/ResearchCallout";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { districts, getDistrict, PLAN_VIEWBOX, polyToPath } from "@/lib/districts";
import { districtCoverImage, getPlaceImage, heroPictures } from "@/lib/place-images";
import { districtVideo } from "@/lib/district-video";
import { featureImage } from "@/lib/district-feature";
import { districtResearch, getReport } from "@/lib/research";

export function generateStaticParams() {
  return districts.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/districts/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const district = getDistrict(slug);
  return { title: district?.name, description: district?.summary };
}

// The locator map draws every district: only shapes and colors, never internal notes.
const locatorDistricts = districts.map((d) => ({
  key: d.key,
  n: d.n,
  color: d.color,
  polys: d.polys.map(polyToPath),
  labels: d.labels,
  zones: d.zones.map((z) => ({ color: z.color, polys: z.polys.map(polyToPath) })),
}));

/**
 * District page (Phase 1 handoff, "District page"): the same template for all ten districts,
 * filled from data/districts.json. Reading the URL's slug happens inside <Suspense>, so the page
 * shell can show at once on navigation (Next 16 instant navigation; see the Next docs guide
 * "instant-navigation"). The fallback holds the hero's space so nothing shifts.
 */
export default function DistrictPage({ params }: PageProps<"/districts/[slug]">) {
  return (
    <Suspense fallback={<div className="h-(--district-hero-h) bg-sand" />}>
      <District params={params} />
    </Suspense>
  );
}

async function District({ params }: { params: PageProps<"/districts/[slug]">["params"] }) {
  const { slug } = await params;
  const district = getDistrict(slug);
  if (!district) notFound();
  // Next by number, wrapping 10 → 1.
  const next = districts.find((d) => d.n === (district.n % districts.length) + 1) ?? districts[0];
  // "Related research" (docs/15, section 7): hidden when the report can't be shown on this deployment.
  const research = districtResearch[district.slug] ? getReport(districtResearch[district.slug]) : undefined;
  // "At a glance" steps aside where the masterplan's own maps show the district (owner, Dec 16, 2026).
  const glance = district.masterplanMaps.length === 0;
  // Photos for the hero's slideshow, after the mini-map: only places whose image is ready.
  const photos = district.heroPlaces.flatMap((placeName) =>
    heroPictures(getPlaceImage(district.key, placeName)).map((picture) => ({ name: placeName, ...picture })),
  );
  // A district with a feature (Discovery Commons) shows the feature's picture there too (owner, Dec 20, 2026).
  const featurePicture = district.feature && featureImage(district.feature.image);
  if (district.feature && featurePicture) {
    photos.push({ name: district.feature.title, src: featurePicture.src, alt: district.feature.alt });
  }

  return (
    <>
      {/* key: a new district remounts the hero, so its text entrance plays again. */}
      <DistrictHero
        key={district.slug}
        slug={district.slug}
        districtKey={district.key}
        n={district.n}
        name={district.name}
        familyLabel={district.familyLabel}
        color={district.color}
        summary={district.summary}
        districts={locatorDistricts}
        viewBox={PLAN_VIEWBOX}
        photos={photos}
      />
      <MasterplanMaps slug={district.slug} maps={district.masterplanMaps} />
      {/* A district with a feature (Discovery Commons, owner request, Dec 18, 2026) shows it instead
          of "What's planned here", which repeated the masterplan legend above it. */}
      {district.feature ? (
        <DistrictFeatureSection feature={district.feature} />
      ) : (
        <WhatsPlannedHere districtKey={district.key} places={district.places} aspirational={district.status === "aspirational"} />
      )}
      <DistrictStories districtKey={district.key} />
      {glance && (
        <AtAGlance
          name={district.name}
          current={district.key}
          color={district.color}
          facts={district.glanceFacts}
          districts={locatorDistricts}
          viewBox={PLAN_VIEWBOX}
        />
      )}
      {research && (
        <div
          className={`px-[clamp(16px,4vw,56px)] pb-[clamp(64px,7vw,88px)] lg:px-(--frame-gutter) ${glance ? "-mt-[clamp(24px,3vw,40px)]" : "pt-[clamp(48px,6vw,76px)]"}`}
        >
          <ResearchCallout slug={research.slug} size="large" />
        </div>
      )}
      {/* The Next district card has no top space of its own; "At a glance" or the research card
          usually gives it. A district with neither (Apple Blossom Residence, Dec 18, 2026) gets the
          research card's bottom space, so the card doesn't sit right under the concept note. */}
      {!glance && !research && <div aria-hidden="true" className="h-[clamp(64px,7vw,88px)]" />}
      <NextDistrict
        slug={next.slug}
        n={next.n}
        name={next.name}
        color={next.color}
        image={districtCoverImage(next.key, next.heroPlaces, next.places)}
        still={districtVideo(next.slug)?.still}
      />
      <DoorwayCards />
    </>
  );
}
