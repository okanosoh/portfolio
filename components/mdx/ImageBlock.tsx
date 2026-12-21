import Image from "next/image";
import type { CSSProperties } from "react";
import {
  workMarkdownCaptionClassName,
  workMarkdownFullCaptionClassName,
} from "@/components/mdx/markdownStyles";
import { workInlineMediaColumnClassName } from "@/components/work/layout";
import { getWorkImageViewTransitionName } from "@/components/work/viewTransition";

type ImageBlockProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  captionAlign?: "left" | "center";
  variant?: "default" | "full" | "main";
  viewTransitionId?: string;
};

export function ImageBlock({
  src,
  alt,
  width,
  height,
  caption,
  captionAlign = "left",
  variant = "default",
  viewTransitionId,
}: ImageBlockProps) {
  const isMain = variant === "main";
  const isFull = isMain || variant === "full";
  const figureClassName = isMain
    ? "work-main-image col-span-full mb-12 mt-10 w-screen justify-self-center"
    : isFull
      ? "work-full-image col-span-full mb-12 mt-10 w-screen justify-self-center"
    : `${workInlineMediaColumnClassName} mb-10 mt-6`;
  const imageFrameClassName = isFull
    ? `${isMain ? "work-main-image-frame" : "work-full-image-frame"} w-full overflow-hidden`
    : "overflow-hidden bg-bg-800";
  const imageSizes = isMain
    ? "(min-width: 1920px) 1920px, 100vw"
    : "(min-width: 1024px) 48rem, 100vw";
  const imageFrameStyle: CSSProperties | undefined = isMain
    ? {
        viewTransitionName: viewTransitionId ? getWorkImageViewTransitionName(viewTransitionId) : undefined,
      }
    : undefined;

  return (
    <figure className={figureClassName}>
      <div
        aria-label={isFull ? alt : undefined}
        className={imageFrameClassName}
        data-work-full-image={isFull ? src : undefined}
        data-work-main-image-src={isMain ? src : undefined}
        role={isFull ? "img" : undefined}
        style={
          isFull
            ? {
                ...imageFrameStyle,
                backgroundImage: `url("${src}")`,
              }
            : imageFrameStyle
        }
      >
        {!isFull ? (
          <Image
            alt={alt}
            className="h-auto w-full object-cover"
            height={height}
            sizes={imageSizes}
            src={src}
            width={width}
          />
        ) : null}
      </div>
      {!isMain && caption ? (
        <figcaption
          className={`${isFull ? workMarkdownFullCaptionClassName : workMarkdownCaptionClassName} ${captionAlign === "center" ? "text-center" : "text-left"}`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
