"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useWorkBackground } from "./PageTransitionProvider";
import styles from "./Work.module.css";
import { workContentMaxClassName, workGridClassName } from "./work/layout";
import { extractImagePalette } from "./work/palette";
import { getWorkImageViewTransitionName } from "./work/viewTransition";
import { projects, type WorkProject } from "./work/workProjects";

// フィルタ UI の表示用ラベル。現状は見た目用で、絞り込みロジック自体はまだ持っていない。
const chips = [
  ["All", "24"],
  ["Product", "11"],
  ["Mobile", "8"],
  ["Brand & Web", "6"],
  ["Systems", "4"],
  ["Research", "3"],
  ["Ongoing", "2"],
] as const;

// hover 直後に即切り替えず、少しだけ間を置いて背景演出を滑らかに見せる。
// hover 演出の入りだけ少し待たせて、背景色の切り替わりを唐突に見せない。
const PALETTE_HOVER_DELAY_MS = 200;

function stripTags(value: string) {
  return value.replace(/<[^>]+>/g, "");
}

// CSS Module で持ちにくいレスポンシブの列幅だけ、TSX 側でまとめて管理する。
const sizeClassNames = {
  xl: "col-span-4 lg:col-span-8",
  wide: "col-span-4 lg:col-span-8",
  lg: "col-span-4 lg:col-span-6",
  md: "col-span-4",
  tall: "col-span-4 lg:col-span-6",
} as const;

const chipClassName =
  "text-caption flex items-center gap-1 whitespace-nowrap px-3 py-2 uppercase tracking-[0.12em]";

const cardTitleClassName =
  "text-heading-sm font-normal text-text-100 md:text-heading-sm-pc";

const cardClassName = "col-span-4 flex flex-col gap-3";

// 条件付き className を見やすく組み立てるための小さなヘルパー。
function cn(...classNames: Array<string | false | null | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function Work() {
  const {
    auroraAnimated,
    canHover,
    navigateWithViewTransition,
    palette: currentPalette,
    setActive,
    setPalette,
  } = useWorkBackground();
  // 現状は見た目だけだが、将来的にフィルタを有効化しやすいよう state 化している。
  const [activeChip, setActiveChip] = useState("All");
  // 背景の wash 演出に流し込む現在の4色。
  const [activePalette, setActivePalette] = useState(currentPalette);
  // 画像から後追いで抽出したパレットをカード ID ごとに保持する。
  const [imagePalettes, setImagePalettes] = useState<Record<string, string[]>>({});
  // wash / vignette の見た目制御用フラグ。
  const [hovering, setHovering] = useState(false);
  const hoverTimer = useRef<number | null>(null);
  const paletteTimer = useRef<number | null>(null);
  const activeProject = useRef<string | null>(null);
  const paletteRequests = useRef(new Map<string, Promise<string[] | null>>());

  useEffect(() => {
    // ページ離脱時にタイマーを残さないように後始末する。
    return () => {
      if (hoverTimer.current) {
        window.clearTimeout(hoverTimer.current);
      }

      if (paletteTimer.current) {
        window.clearTimeout(paletteTimer.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    setPalette(activePalette);
    setActive(hovering);
  }, [activePalette, hovering, setActive, setPalette]);

  function activateProject(project: WorkProject) {
    if (hoverTimer.current) {
      window.clearTimeout(hoverTimer.current);
    }

    if (paletteTimer.current) {
      window.clearTimeout(paletteTimer.current);
    }

    activeProject.current = project.idx;
    setHovering(true);

    // 少し遅らせて色を切り替えることで、hover の入りを滑らかに見せる。
    paletteTimer.current = window.setTimeout(() => {
      const cachedPalette = imagePalettes[project.idx];
      setActivePalette(cachedPalette ?? project.palette);

      if (!cachedPalette && project.img && !paletteRequests.current.has(project.idx)) {
        const request = extractImagePalette(project.img).catch(() => null);
        paletteRequests.current.set(project.idx, request);
        request.then((palette) => {
          if (!palette) return;

          setImagePalettes((current) => ({
            ...current,
            [project.idx]: palette,
          }));

          if (activeProject.current === project.idx) {
            setActivePalette(palette);
          }
        });
      }
    }, PALETTE_HOVER_DELAY_MS);
  }

  function releasePalette() {
    if (paletteTimer.current) {
      window.clearTimeout(paletteTimer.current);
    }

    activeProject.current = null;
    // pointer が外れた瞬間ではなく、少し遅れて演出を戻す。
    hoverTimer.current = window.setTimeout(() => {
      setHovering(false);
    }, 300);
  }

  function activateProjectIfHoverable(project: WorkProject) {
    if (canHover) {
      activateProject(project);
    }
  }

  function releasePaletteIfHoverable() {
    if (canHover) {
      releasePalette();
    }
  }

  return (
    <div
      className={cn(
        styles.root,
        !auroraAnimated && styles.motionOff,
        "relative min-h-screen overflow-x-hidden text-text-100",
      )}
    >
      <div className="relative z-[1]">
        <main className="px-5 pb-4 pt-20 sm:pb-20 md:px-10 md:pt-[120px] lg:px-[120px] lg:pb-[120px]">
          {/* Filter placed above the gallery */}
          <div
            className={cn(
              styles.filterbar,
              "-mx-5 mb-6 overflow-auto px-5 md:-mx-10 md:mb-10 md:px-10 lg:-mx-[120px] lg:px-[120px]",
            )}
          >
            <div className={workContentMaxClassName}>
              <div className="box-content flex w-max items-center gap-2 pr-5">
                {chips.map(([label, count]) => (
                  <button
                    className={cn(styles.chip, chipClassName, activeChip === label && styles.chipActive)}
                    key={label}
                    onClick={() => setActiveChip(label)}
                    type="button"
                  >
                    {label} <sup className="text-label">{count}</sup>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <section
            className={workGridClassName}
            aria-label="Selected work"
          >
            {/* カードごとに palette を切り替えながら、必要なら詳細ページへの導線も付ける。 */}
            {projects.map((project) => {
              const palette = imagePalettes[project.idx] ?? project.palette;
              const swatchStyle = {
                background: palette[0],
                backgroundImage: `linear-gradient(135deg, ${palette[0]}, ${palette[1]})`,
                viewTransitionName: project.href ? getWorkImageViewTransitionName(project.idx) : undefined,
              } as CSSProperties;
              const cardClasses = cn(styles.cell, cardClassName, sizeClassNames[project.size]);

              // 記事リンクの有無にかかわらず、カード本体の見た目は共通化しておく。
              const cardBody = (
                <>
                  <div
                    className={cn(styles.swatch, "relative aspect-[2/1] w-full overflow-hidden")}
                    data-work-source-image="true"
                    style={swatchStyle}
                  >
                    {project.img ? (
                      <Image
                        alt={stripTags(project.en)}
                        fill
                        priority={project.idx === "01"}
                        sizes="(max-width: 900px) 100vw, 66vw"
                        src={project.img}
                      />
                    ) : null}
                  </div>

                  <div className={cn(styles.info, "flex flex-col gap-2 px-1")}>
                    <div className="flex flex-col gap-0.5">
                      <div className="text-label flex items-center gap-3 uppercase tracking-[0.12em] text-text-70">
                        <span className="relative inline-flex self-stretch items-center whitespace-nowrap pr-3 after:absolute after:right-0 after:top-[calc(50%_-_1px)] after:h-[calc(100%_-_4px)] after:w-px after:-translate-y-1/2 after:bg-current after:content-['']">{`Nº${Number(project.idx)} · ${project.year}`}</span>
                        <span>{project.tags.join(" · ")}</span>
                      </div>
                      <h3 className={cardTitleClassName} dangerouslySetInnerHTML={{ __html: project.en }} />
                    </div>
                    <div className="text-caption text-text-100">{project.jp}</div>
                  </div>
                </>
              );

              // 詳細ページがあるカードだけ Link として描画する。
              const projectHref = project.href;

              if (projectHref) {
                return (
                  <Link
                    className={cardClasses}
                    href={projectHref}
                    key={project.idx}
                    onClick={(event) => {
                      if (
                        event.defaultPrevented ||
                        event.button !== 0 ||
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey
                      ) {
                        return;
                      }

                      event.preventDefault();
                      const sourceElement = event.currentTarget.querySelector<HTMLElement>("[data-work-source-image]");

                      if (project.img && sourceElement) {
                        navigateWithViewTransition(projectHref, {
                          imageSrc: project.img,
                          sourceElement,
                        });
                      } else {
                        navigateWithViewTransition(projectHref);
                      }
                    }}
                    onBlur={releasePaletteIfHoverable}
                    onFocus={() => activateProjectIfHoverable(project)}
                    onMouseEnter={() => activateProjectIfHoverable(project)}
                    onMouseLeave={releasePaletteIfHoverable}
                  >
                    {cardBody}
                  </Link>
                );
              }

              return (
                <article
                  className={cardClasses}
                  key={project.idx}
                  onBlur={releasePaletteIfHoverable}
                  onFocus={() => activateProjectIfHoverable(project)}
                  onMouseEnter={() => activateProjectIfHoverable(project)}
                  onMouseLeave={releasePaletteIfHoverable}
                  tabIndex={0}
                >
                  {cardBody}
                </article>
              );
            })}
          </section>
        </main>

        <footer className={cn(styles.footer, "p-5")}>
          <div className="text-caption flex justify-between uppercase tracking-[0.12em] text-text-70">
            <span>© 2020 — 2026 · soh okano · all rights reserved</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
