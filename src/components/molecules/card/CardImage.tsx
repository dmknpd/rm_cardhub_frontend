interface CardImageProps {
  src: string;
  alt: string;
}

export const CardImage = ({ src, alt }: CardImageProps) => (
  <figure className="relative">
    <img src={src} alt={alt} className="w-full h-64 object-cover" />
    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
  </figure>
);
