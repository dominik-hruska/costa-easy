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
