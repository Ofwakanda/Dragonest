import Image from "next/image";

export function TaskingPhoto({ src, alt, caption, priority = false }: {
  src: string; alt: string; caption: string; priority?: boolean;
}) {
  return (
    <figure className="mm-work-photo">
      <Image src={src} alt={alt} width={1440} height={960} unoptimized priority
        sizes="(min-width: 900px) 560px, 100vw" className="mm-tasking-photo" />
      <figcaption>{caption}<span>Illustrative image</span></figcaption>
    </figure>
  );
}
