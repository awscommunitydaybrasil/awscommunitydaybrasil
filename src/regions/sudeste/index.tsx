import RegionPage from "@/regions/RegionPage";
import type { Sponsor, Speaker, Organizer } from "@/regions/types";
import config from "./data/config.json";
import organizers from "./data/organizers.json";
import speakers from "./data/speakers.json";
import schedule from "./data/schedule.json";
import sponsors from "./data/sponsors.json";
import volunteers from "./data/volunteers.json";
import heroImage from "./assets/postcard-bh.png";

import fernandaVolPhoto from "./assets/volunteers/fernanda-costa.jpeg";
import evertonVolPhoto from "./assets/volunteers/everton-fonseca.jpeg";
import jaquelineVolPhoto from "./assets/volunteers/jaqueline-silveira.jpeg";
import gabrielaVolPhoto from "./assets/volunteers/gabriela-oliveira.jpeg";
import brenoVolPhoto from "./assets/volunteers/breno-carvalho.jpeg";
import guilhermeVolPhoto from "./assets/volunteers/guilherme-souza.jpeg";

import rafaelaPhoto from "./assets/rafaela-vidotti.jpg";
import flavioPhoto from "./assets/flavio-pimenta.jpg";
import alexandrePhoto from "./assets/alexandre-ballestero-paula.jpg";
import anaPhoto from "./assets/ana-carolyne.png";
import carlosPhoto from "./assets/carlos-augusto-souza-carvalho.jpg";
import fabioPhoto from "./assets/fabio-baldin.png";
import felipePhoto from "./assets/felipe-kiko.jpg";
import jessicaPhoto from "./assets/jessica-cristina-coelho.jpg";
import mauricioPhoto from "./assets/mauricio-naka.jpg";
import palomaPhoto from "./assets/paloma-lataliza.jpg";
import rafaelPhoto from "./assets/rafael-fernandes.jpg";
import veronicaPhoto from "./assets/veronica-torres.jpg";

import darkoPhoto from "./assets/speakers/darko-mesaros.jpg";
import pallaPhoto from "./assets/speakers/palla.jpg";
import arthurPhoto from "./assets/speakers/arthur-nycael.jpg";
import danPhoto from "./assets/speakers/dan-rezende.jpg";
import laysPhoto from "./assets/speakers/lays-rodrigues.jpg";
import lucasPhoto from "./assets/speakers/lucas-israel.jpg";
import marianaPhoto from "./assets/speakers/mariana-mercier.jpg";
import samanthaPhoto from "./assets/speakers/samantha-chiachio.jpg";
import marangonPhoto from "./assets/speakers/carlos-marangon.jpg";
import edCarlosPhoto from "./assets/speakers/ed-carlos-marinho.jpg";
import camiloPhoto from "./assets/speakers/camilo-giannella.jpg";
import naiaraPhoto from "./assets/speakers/naiara-medeiros.jpg";
import evandroPhoto from "./assets/speakers/evandro-pires.jpg";
import raphaelPhoto from "./assets/speakers/raphael-moura.jpg";
import linoPhoto from "./assets/speakers/william-lino.jpg";
import tiagoPhoto from "./assets/speakers/tiago-reichert.jpg";
import joaoPhoto from "./assets/speakers/joao-cesar.jpg";
import ricardoPhoto from "./assets/speakers/ricardo-gulias.jpg";
import thamirisPhoto from "./assets/speakers/thamiris-adriano.jpg";
import liviaPhoto from "./assets/speakers/livia-mor.jpg";
import fabioVianaPhoto from "./assets/speakers/fabio-viana.jpg";

import awsLogo from "./assets/sponsors/aws.png";
import dayrellLogo from "./assets/sponsors/dayrell.png";
import escolaawsLogo from "./assets/sponsors/escola-aws.png";
import netminasLogo from "./assets/sponsors/net-minas.jpeg";
import cotemigLogo from "./assets/sponsors/cotemig.png";
import daredeLogo from "./assets/sponsors/darede.png";
import lucralizeLogo from "./assets/sponsors/lucralize.png";
import isacaLogo from "./assets/sponsors/isaca.jpeg";

const photoMap: Record<string, string> = {
  "rafaela-vidotti.jpg": rafaelaPhoto,
  "flavio-pimenta.jpg": flavioPhoto,
  "alexandre-ballestero-paula.jpg": alexandrePhoto,
  "ana-carolyne.png": anaPhoto,
  "carlos-augusto-souza-carvalho.jpg": carlosPhoto,
  "fabio-baldin.png": fabioPhoto,
  "felipe-kiko.jpg": felipePhoto,
  "jessica-cristina-coelho.jpg": jessicaPhoto,
  "mauricio-naka.jpg": mauricioPhoto,
  "paloma-lataliza.jpg": palomaPhoto,
  "rafael-fernandes.jpg": rafaelPhoto,
  "veronica-torres.jpg": veronicaPhoto,
};

const speakerPhotoMap: Record<string, string> = {
  "darko-mesaros.jpg": darkoPhoto,
  "palla.jpg": pallaPhoto,
  "arthur-nycael.jpg": arthurPhoto,
  "dan-rezende.jpg": danPhoto,
  "lays-rodrigues.jpg": laysPhoto,
  "lucas-israel.jpg": lucasPhoto,
  "mariana-mercier.jpg": marianaPhoto,
  "samantha-chiachio.jpg": samanthaPhoto,
  "carlos-marangon.jpg": marangonPhoto,
  "ed-carlos-marinho.jpg": edCarlosPhoto,
  "camilo-giannella.jpg": camiloPhoto,
  "naiara-medeiros.jpg": naiaraPhoto,
  "evandro-pires.jpg": evandroPhoto,
  "raphael-moura.jpg": raphaelPhoto,
  "william-lino.jpg": linoPhoto,
  "tiago-reichert.jpg": tiagoPhoto,
  "joao-cesar.jpg": joaoPhoto,
  "ricardo-gulias.jpg": ricardoPhoto,
  "thamiris-adriano.jpg": thamirisPhoto,
  "livia-mor.jpg": liviaPhoto,
  "fabio-viana.jpg": fabioVianaPhoto
};

const logoMap: Record<string, string> = {
  "aws.png": awsLogo,
  "dayrell.png": dayrellLogo,
  "escola-aws.png": escolaawsLogo,
  "net-minas.jpeg": netminasLogo,
  "cotemig.png": cotemigLogo,
  "darede.png": daredeLogo,
  "lucralize.png": lucralizeLogo,
  "isaca.jpeg": isacaLogo
};

const resolvedOrganizers = organizers.map((org) => ({
  ...org,
  photo: photoMap[org.photo] || org.photo,
}));

const resolvedSpeakers: Speaker[] = speakers.map((speaker) => ({
  ...speaker,
  photo: speakerPhotoMap[speaker.photo] || speaker.photo,
}));

const resolvedSponsors: Sponsor[] = sponsors.map((sponsor) => {
  const filename = sponsor.logo.split("/").pop() || "";
  return {
    ...sponsor,
    logo: logoMap[filename] || sponsor.logo,
    tier: sponsor.tier as Sponsor["tier"],
  };
});

const volunteerPhotoMap: Record<string, string> = {
  "fernanda-costa.jpeg": fernandaVolPhoto,
  "everton-fonseca.jpeg": evertonVolPhoto,
  "jaqueline-silveira.jpeg": jaquelineVolPhoto,
  "gabriela-oliveira.jpeg": gabrielaVolPhoto,
  "breno-carvalho.jpeg": brenoVolPhoto,
  "guilherme-souza.jpeg": guilhermeVolPhoto,
};

const resolvedVolunteers = volunteers.map((vol) => ({
  ...vol,
  photo: volunteerPhotoMap[vol.photo] || vol.photo,
}));

const Sudeste = () => (
  <RegionPage
    edition={{ year: 2026, canonicalPath: "/2026/sudeste/", ogImagePath: "/og/sudeste.png" }}
    config={config}
    organizers={resolvedOrganizers}
    speakers={resolvedSpeakers}
    schedule={schedule}
    sponsors={resolvedSponsors}
    volunteers={resolvedVolunteers}
    heroImage={heroImage}
  />
);

export default Sudeste;
