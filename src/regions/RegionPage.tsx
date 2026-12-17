import { useEffect } from "react";
import type { RegionConfig, Organizer, Speaker, ScheduleItem, Sponsor } from "./types";
import RegionHeader from "./components/RegionHeader";
import RegionHero from "./components/RegionHero";
import InfoCardsSection from "./components/InfoCardsSection";
import ExpectationsSection from "./components/ExpectationsSection";
import CallForSpeakersSection from "./components/CallForSpeakersSection";
import CallForSponsorsSection from "./components/CallForSponsorsSection";
import SpeakersSection from "./components/SpeakersSection";
import ScheduleSection from "./components/ScheduleSection";
import SponsorsSection from "./components/SponsorsSection";
import CommunitiesSection from "./components/CommunitiesSection";
import PhotoGalleryCard from "./components/PhotoGalleryCard";
import OrganizersSection from "./components/OrganizersSection";
import VolunteersSection from "./components/VolunteersSection";
import RegionFooter from "./components/RegionFooter";
import SeoHead from "@/components/SeoHead";
import { EditionContext, buildEditionContext } from "./EditionContext";
import { parseTargetDate } from "./lib/date";

interface RegionPageProps {
  config: RegionConfig;
  organizers: Organizer[];
  speakers: Speaker[];
  schedule: ScheduleItem[];
  scheduleLoading?: boolean;
  sponsors: Sponsor[];
  heroImage: string;
  eventPhoto?: string;
  volunteers?: Organizer[];
  edition: {
    year: number;
    canonicalPath: string;
    ogImagePath: string;
    themeClass?: string;
    heroLockup?: boolean;
  };
}

const BASE_URL = "https://awscommunityday.com.br";

function isPastEvent(targetDate: string): boolean {
  const eventDate = parseTargetDate(targetDate);
  if (!eventDate) return false;
  // Consider the event as "past" only after the event day ends (next day midnight)
  const endOfEventDay = new Date(eventDate);
  endOfEventDay.setHours(23, 59, 59, 999);
  const now = new Date();
  return endOfEventDay < now;
}

const RegionPage = ({ config, organizers, speakers, schedule, scheduleLoading, sponsors, heroImage, eventPhoto, volunteers, edition }: RegionPageProps) => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const past = isPastEvent(config.targetDate);

  const targetDateObj = parseTargetDate(config.targetDate);
  const formattedDate = targetDateObj
    ? `${String(targetDateObj.getDate()).padStart(2, "0")}/${String(targetDateObj.getMonth() + 1).padStart(2, "0")}/${targetDateObj.getFullYear()}`
    : "Em breve";

  const pageTitle = `AWS Community Day Brasil ${edition.year} — ${config.regionName}${config.location.city ? ` (${config.location.city})` : ""}`;
  const pageDescription = config.location.city && targetDateObj
    ? `${config.subtitle}. ${config.location.city} — ${formattedDate}.`
    : `${config.subtitle}.`;
  const canonicalUrl = `${BASE_URL}${edition.canonicalPath}`;
  const ogImageUrl = `${BASE_URL}${edition.ogImagePath}`;
  const editionContext = buildEditionContext(edition.year, { themeClass: edition.themeClass, heroLockup: edition.heroLockup });

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `AWS Community Day Brasil ${edition.year} - ${config.regionName}`,
    ...(targetDateObj ? { startDate: config.targetDate } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: past ? "https://schema.org/EventCompleted" : "https://schema.org/EventScheduled",
    ...(config.location.venue || config.location.city
      ? {
          location: {
            "@type": "Place",
            name: config.location.venue || config.location.city,
            address: config.location.city,
          },
        }
      : {}),
    image: [ogImageUrl],
    description: pageDescription,
    organizer: {
      "@type": "Organization",
      name: "AWS Community Day Brasil",
      url: BASE_URL,
    },
    url: canonicalUrl,
  };

  return (
    <EditionContext.Provider value={editionContext}>
    <div className={`min-h-screen bg-background${edition.themeClass ? ` ${edition.themeClass}` : ""}`}>
      <SeoHead
        config={{
          title: pageTitle,
          description: pageDescription,
          canonicalUrl,
          og: {
            url: canonicalUrl,
            image: {
              url: ogImageUrl,
              alt: `Postcard oficial da edicao ${config.regionName} do AWS Community Day Brasil`,
              width: 1200,
              height: 630,
            },
          },
          twitter: {
            url: canonicalUrl,
            image: {
              url: ogImageUrl,
              alt: `Postcard oficial da edicao ${config.regionName} do AWS Community Day Brasil`,
              width: 1200,
              height: 630,
            },
          },
          jsonLd: [eventJsonLd],
        }}
      />
      <RegionHeader regionName={edition.heroLockup ? config.regionName : undefined} registrationUrl={past ? undefined : config.registration.url || undefined} hasSpeakers={speakers.length > 0} />
      <RegionHero config={config} heroImage={heroImage} past={past} />
      {past && config.pastEvent?.photosUrl && eventPhoto && (
        <PhotoGalleryCard photosUrl={config.pastEvent.photosUrl} photoImage={eventPhoto} />
      )}
      <InfoCardsSection config={config} formattedDate={formattedDate} past={past} />
      {!past && config.callForSpeakersUrl && <CallForSpeakersSection url={config.callForSpeakersUrl} config={config} formattedDate={formattedDate} />}
      {!past && <ExpectationsSection />}
      <SpeakersSection speakers={speakers} past={past} />
      <ScheduleSection schedule={schedule} hasSpeakers={speakers.length > 0} loading={scheduleLoading} />
      {!past && config.callForSponsorsUrl && <CallForSponsorsSection url={config.callForSponsorsUrl} config={config} />}
      <SponsorsSection sponsors={sponsors} />
      {(config.communities || config.pastEvent?.communities) && (
        <CommunitiesSection communities={config.communities || config.pastEvent?.communities || []} />
      )}
      <OrganizersSection organizers={organizers} />
      {!!volunteers?.length && <VolunteersSection volunteers={volunteers} />}
      <RegionFooter config={config} />
    </div>
    </EditionContext.Provider>
  );
};

export default RegionPage;
