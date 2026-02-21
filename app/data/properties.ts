import FooterBgImg from "~/assets/img/footer-bg-img.jpg";
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import LandscapeImg from "~/assets/img/landscape.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";
import propertiesRaw from "~/data/properties.json";
import type {
  CardProps,
  PropertyDetailData,
  PropertyDetailRawData,
  PropertyImageKey,
} from "~/types/components";

const DEFAULT_GALLERY_WIDTH = 1920;
const DEFAULT_GALLERY_HEIGHT = 1080;

const propertyImageByKey: Record<PropertyImageKey, string> = {
  footerBgImg: FooterBgImg,
  jungleHideawayImg: JungleHideawayImg,
  landscapeImg: LandscapeImg,
  oceanBreezeImg: OceanBreezeImg,
};

const resolveImage = (imageKey: PropertyImageKey) => propertyImageByKey[imageKey];

const resolveProperty = ({
  cardImageKey,
  gallery,
  ...property
}: PropertyDetailRawData): PropertyDetailData => ({
  ...property,
  cardImage: resolveImage(cardImageKey),
  gallery: gallery.map(({ srcKey, width, height, ...image }) => ({
    ...image,
    width: width ?? DEFAULT_GALLERY_WIDTH,
    height: height ?? DEFAULT_GALLERY_HEIGHT,
    src: resolveImage(srcKey),
  })),
});

export const propertyDetails: PropertyDetailData[] = (
  propertiesRaw as PropertyDetailRawData[]
).map(resolveProperty);

const propertyBySlug = new Map(
  propertyDetails.map((property) => [property.slug, property]),
);

const toCardProps = (property: PropertyDetailData): CardProps => ({
  image: property.cardImage,
  title: property.title,
  location: property.location,
  price: property.price,
  priceUnit: "night",
  sleeps: `${property.sleeps} sleeps`,
  badge: property.badge,
  href: property.href,
});

export const homePropertyCards: CardProps[] = propertyDetails
  .slice(0, 2)
  .map(toCardProps);

export const listingPropertyCards: CardProps[] = propertyDetails.map(toCardProps);

export const getPropertyDetailBySlug = (slug: string) =>
  propertyBySlug.get(slug) ?? null;
