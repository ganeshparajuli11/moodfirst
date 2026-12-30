import Image, { type StaticImageData } from "next/image";

type Props = { src: StaticImageData; name: string; alt: string; dark?: boolean; priority?: boolean; className?: string };

export function Bottle({ src, name, alt, dark, priority, className = "" }: Props) {
  return (
    <div className={`bottle relative aspect-[1270/1800] ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 768px) 50vw, 90vw" preload={priority} />
      <p aria-hidden data-label className={`bottle-label absolute top-[55%] left-[24%] ${dark ? "text-white" : "text-cap"}`}>
        Slow Hours
        <br />
        {name}
      </p>
    </div>
  );
}
