import Image from "next/image";
import type { ReactNode } from "react";

type MediaProps = {
  image: string;
  alt: string;
  caption?: ReactNode;
  children: ReactNode;
  /** Put the picture on the right on wide screens. */
  flip?: boolean;
  /** Aspect ratio of the picture frame, e.g. "4 / 3". */
  ratio?: string;
  focus?: string;
  /** Show the whole picture (drawings, renders) instead of cropping it. */
  contain?: boolean;
};

/** Text beside a photograph. Stacks on small screens with the picture first. */
export function Media({ image, alt, caption, children, flip, ratio = "4 / 3", focus, contain }: MediaProps) {
  return (
    <div className={"media" + (flip ? " media--flip" : "")}>
      <figure className="media-fig">
        <div className={"media-frame" + (contain ? " media-frame--contain" : "")} style={{ aspectRatio: ratio }}>
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 960px) 45vw, 100vw"
            style={{ objectFit: contain ? "contain" : "cover", objectPosition: focus ?? "center" }}
          />
        </div>
        {caption ? <figcaption className="media-cap">{caption}</figcaption> : null}
      </figure>
      <div className="media-body">{children}</div>
    </div>
  );
}

/** A single framed photograph with a caption. */
export function Plate({ image, alt, caption, ratio = "16 / 9", focus, contain, sizes = "100vw" }: {
  image: string;
  alt: string;
  caption?: ReactNode;
  ratio?: string;
  focus?: string;
  contain?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="plate">
      <div className={"media-frame" + (contain ? " media-frame--contain" : "")} style={{ aspectRatio: ratio }}>
        <Image src={image} alt={alt} fill sizes={sizes} style={{ objectFit: contain ? "contain" : "cover", objectPosition: focus ?? "center" }} />
      </div>
      {caption ? <figcaption className="media-cap">{caption}</figcaption> : null}
    </figure>
  );
}
