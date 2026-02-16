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
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  description: string;
  btnTitle?: string;
  btnLink?: string;
};
