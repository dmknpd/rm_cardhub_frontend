import card_placeholder from "../../../assets/img/card_placeholder.jpeg";

interface CardImageProps {
  src: string | null;
  alt: string;
}

export const CardImage = ({ src, alt }: CardImageProps) => {
  const imageSrc = src || card_placeholder;

  return (
    <figure className="relative">
      <img src={imageSrc} alt={alt} className="w-64 h-64 object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
    </figure>
  );
};
