export type CardProps = {
  image: string;
  title: string;
  location: string;
  price: string;
  priceUnit?: string;
  sleeps: string;
  badge?: string;
  href?: string;
};

export type TextWithCtaSectionProps = {
  titleBefore?: string;
  titleHighlight?: string;
  titleAfter?: string;
  description?: string;
  btnTitle?: string;
  btnLink?: string;
  button?: boolean;
};

export type AboutStoryImage = {
  src: string;
  alt: string;
  variant?: "portrait";
};

export type AboutStoryPoint = {
  label: string;
  before: string;
  highlight: string;
  after: string;
};

export type PropertyGalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PropertyImageKey =
  | "footerBgImg"
  | "jungleHideawayImg"
  | "landscapeImg"
  | "oceanBreezeImg";

export type PropertyRawGalleryImage = {
  srcKey: PropertyImageKey;
  alt: string;
  width?: number;
  height?: number;
};

export type PropertyAmenity = {
  label: string;
};

export type PropertyDetailData = {
  slug: string;
  title: string;
  location: string;
  price: string;
  priceUnit: string;
  sleeps: number;
  bedrooms: number;
  bathrooms: number;
  badge?: string;
  href: string;
  cardImage: string;
  cardAlt: string;
  gallery: PropertyGalleryImage[];
  aboutPrimary: string;
  amenitiesTitle: string;
  amenities: PropertyAmenity[];
  aboutSecondary: string;
  locationTitle: string;
  locationDescription: string;
  mapEmbedUrl: string;
  mapLink: string;
  inquiryTitle: string;
  inquiryDescription: string;
};

export type PropertyDetailRawData = Omit<
  PropertyDetailData,
  "cardImage" | "gallery"
> & {
  cardImageKey: PropertyImageKey;
  gallery: PropertyRawGalleryImage[];
};

export type ActivityDetailData = {
  slug: string;
  title: string;
  location: string;
  price: string;
  priceUnit: string;
  sleeps: number;
  bedrooms: number;
  bathrooms: number;
  badge?: string;
  href: string;
  cardImage: string;
  cardAlt: string;
  gallery: PropertyGalleryImage[];
  aboutPrimary: string;
  amenitiesTitle: string;
  amenities: PropertyAmenity[];
  aboutSecondary: string;
  locationTitle: string;
  locationDescription: string;
  inquiryTitle: string;
  inquiryDescription: string;
};

export type ActivityDetailRawData = Omit<
  ActivityDetailData,
  "cardImage" | "gallery"
> & {
  cardImageKey: PropertyImageKey;
  gallery: PropertyRawGalleryImage[];
};
