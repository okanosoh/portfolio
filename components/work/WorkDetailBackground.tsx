"use client";

import { useLayoutEffect } from "react";
import { useWorkBackground } from "../PageTransitionProvider";
import { extractImagePalette } from "./palette";
import { defaultPalette, type WorkProject } from "./workProjects";

type WorkDetailBackgroundProps = {
  project?: Pick<WorkProject, "img" | "palette"> | null;
};

export function WorkDetailBackground({ project }: WorkDetailBackgroundProps) {
  const { setActive, setPalette } = useWorkBackground();

  useLayoutEffect(() => {
    const root = document.documentElement;
    const target = document.querySelector<HTMLElement>(".work-main-image-frame");

    if (!target) {
      return;
    }

    const updateOverlayHeight = () => {
      root.style.setProperty(
        "--work-detail-overlay-height",
        `${Math.max(0, target.getBoundingClientRect().top)}px`,
      );
    };

    updateOverlayHeight();
    window.addEventListener("resize", updateOverlayHeight);

    return () => {
      window.removeEventListener("resize", updateOverlayHeight);
      root.style.removeProperty("--work-detail-overlay-height");
    };
  }, []);

  useLayoutEffect(() => {
    let cancelled = false;
    const fallbackPalette = project?.palette ?? defaultPalette;

    setActive(true);
    setPalette(fallbackPalette);

    if (project?.img) {
      extractImagePalette(project.img)
        .then((nextPalette) => {
          if (!cancelled && nextPalette) {
            setPalette(nextPalette);
          }
        })
        .catch(() => {
          // Fall back to the hand-tuned palette if browser canvas extraction fails.
        });
    }

    return () => {
      cancelled = true;
    };
  }, [project, setActive, setPalette]);

  return null;
}
