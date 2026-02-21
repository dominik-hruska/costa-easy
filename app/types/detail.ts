import type {
  ActivityDetailData,
  PropertyDetailData,
  PropertyGalleryImage,
} from "./components";

export type DetailHeroSectionProps = {
  photos: PropertyGalleryImage[];
};

export type DetailHeroLightbox = {
  init: () => void;
  destroy: () => void;
  loadAndOpen: (index: number) => void;
};

export type DetailInfoPropertiesProps = {
  property: PropertyDetailData | ActivityDetailData;
};

export type DetailContactFormProps = {
  title: string;
  description: string;
  inModal?: boolean;
};

export type DetailContactFormModel = {
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  message: string;
};

export type DetailGoogleMapsProps = {
  title: string;
  description: string;
  embedUrl: string;
  mapLink: string;
};
