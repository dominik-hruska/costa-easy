import FooterBgImg from "~/assets/img/footer-bg-img.jpg";
import JungleHideawayImg from "~/assets/img/jungle-hideaway.png";
import LandscapeImg from "~/assets/img/landscape.png";
import OceanBreezeImg from "~/assets/img/ocean-breeze-villa.png";
import activitiesRaw from "~/data/activities.json";
import type {
  ActivityDetailData,
  ActivityDetailRawData,
  CardProps,
  PropertyImageKey,
} from "~/types/components";

const DEFAULT_GALLERY_WIDTH = 1920;
const DEFAULT_GALLERY_HEIGHT = 1080;

const activityImageByKey: Record<PropertyImageKey, string> = {
  footerBgImg: FooterBgImg,
  jungleHideawayImg: JungleHideawayImg,
  landscapeImg: LandscapeImg,
  oceanBreezeImg: OceanBreezeImg,
};

const resolveImage = (imageKey: PropertyImageKey) => activityImageByKey[imageKey];

const resolveActivity = ({
  cardImageKey,
  gallery,
  ...activity
}: ActivityDetailRawData): ActivityDetailData => ({
  ...activity,
  cardImage: resolveImage(cardImageKey),
  gallery: gallery.map(({ srcKey, width, height, ...image }) => ({
    ...image,
    width: width ?? DEFAULT_GALLERY_WIDTH,
    height: height ?? DEFAULT_GALLERY_HEIGHT,
    src: resolveImage(srcKey),
  })),
});

export const activityDetails: ActivityDetailData[] = (
  activitiesRaw as ActivityDetailRawData[]
).map(resolveActivity);

const activityBySlug = new Map(
  activityDetails.map((activity) => [activity.slug, activity]),
);

const toCardProps = (activity: ActivityDetailData): CardProps => ({
  image: activity.cardImage,
  title: activity.title,
  location: activity.location,
  price: activity.price,
  priceUnit: activity.priceUnit,
  sleeps: `${activity.sleeps} spots`,
  badge: activity.badge,
  href: activity.href,
});

export const homeActivityCards: CardProps[] = activityDetails
  .slice(0, 3)
  .map(toCardProps);

export const listingActivityCards: CardProps[] = activityDetails.map(toCardProps);

export const getActivityDetailBySlug = (slug: string) =>
  activityBySlug.get(slug) ?? null;
