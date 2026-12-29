"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

interface HeroAnimatedBackgroundProps {
  heroRef: React.RefObject<HTMLElement | null>;
}

export default function HeroAnimatedBackground({
  heroRef,
}: HeroAnimatedBackgroundProps) {
  const wallLayerRef = useRef<HTMLDivElement | null>(null);
  const interiorLayerRef = useRef<HTMLDivElement | null>(null);
  const finalBaseRef = useRef<HTMLDivElement | null>(null);
  const paintLayerRef = useRef<HTMLDivElement | null>(null);
  const reflectionLayerRef = useRef<HTMLDivElement | null>(null);
  const specularRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const wallEl = wallLayerRef.current;
    const interiorEl = interiorLayerRef.current;
    const finalBaseEl = finalBaseRef.current;
    const paintEl = paintLayerRef.current;
    const reflectionEl = reflectionLayerRef.current;
    const specEl = specularRef.current;

    if (
      !heroEl ||
      !wallEl ||
      !interiorEl ||
      !finalBaseEl ||
      !paintEl ||
      !reflectionEl
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionAllowed: "(prefers-reduced-motion: no-preference)",
        desktopPointer: "(pointer: fine) and (min-width: 992px)",
      },
      (context) => {
        const { motionAllowed, desktopPointer } = context.conditions ?? {};
        if (!motionAllowed) return;

        // Pause CSS ambient animations when hero scrolls out of viewport
        const viewportObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              heroEl.classList.toggle("hero-paused", !entry.isIntersecting);
            });
          },
          { threshold: 0.05 }
        );
        viewportObserver.observe(heroEl);

        if (!desktopPointer) {
          return () => {
            viewportObserver.disconnect();
            heroEl.classList.remove("hero-paused");
          };
        }

        // Desktop-only interactive 2.5D mouse parallax (5-15px H, 5-10px V, max 1-2deg)
        // NOTE: Never alters opacity, clip-path, or resets entrance animations.
        const wallX = gsap.quickTo(wallEl, "x", { duration: 1.0, ease: "power3.out" });
        const wallY = gsap.quickTo(wallEl, "y", { duration: 1.0, ease: "power3.out" });

        const intX = gsap.quickTo(interiorEl, "x", { duration: 0.9, ease: "power3.out" });
        const intY = gsap.quickTo(interiorEl, "y", { duration: 0.9, ease: "power3.out" });

        const baseX = gsap.quickTo(finalBaseEl, "x", { duration: 0.9, ease: "power3.out" });
        const baseY = gsap.quickTo(finalBaseEl, "y", { duration: 0.9, ease: "power3.out" });

        const refX = gsap.quickTo(reflectionEl, "x", { duration: 0.82, ease: "power3.out" });
        const refY = gsap.quickTo(reflectionEl, "y", { duration: 0.82, ease: "power3.out" });

        const paintX = gsap.quickTo(paintEl, "x", { duration: 0.75, ease: "power3.out" });
        const paintY = gsap.quickTo(paintEl, "y", { duration: 0.75, ease: "power3.out" });
        const paintRotY = gsap.quickTo(paintEl, "rotateY", { duration: 0.85, ease: "power3.out" });
        const paintRotX = gsap.quickTo(paintEl, "rotateX", { duration: 0.85, ease: "power3.out" });

        const specX = specEl
          ? gsap.quickTo(specEl, "x", { duration: 0.4, ease: "power2.out" })
          : null;
        const specY = specEl
          ? gsap.quickTo(specEl, "y", { duration: 0.4, ease: "power2.out" })
          : null;
        const specOpacity = specEl
          ? gsap.quickTo(specEl, "opacity", { duration: 0.35, ease: "power2.out" })
          : null;

        const handleMouseMove = (event: MouseEvent) => {
          const rect = heroEl.getBoundingClientRect();
          const relX = event.clientX - rect.left;
          const relY = event.clientY - rect.top;
          const normX = relX / rect.width - 0.5;
          const normY = relY / rect.height - 0.5;

          // Layer 1-2 (Background wall): 5px H, 5px V
          wallX(normX * -5);
          wallY(normY * -5);

          // Layer 3-4 (Interior + final composite): 8px H, 6px V
          intX(normX * -8);
          intY(normY * -6);
          baseX(normX * -8);
          baseY(normY * -6);

          // Layer 7 (Floor reflections): 10px H, 7px V
          refX(normX * -10);
          refY(normY * -7);

          // Layer 5-6 (Unified red paint wave & droplets): 14px H, 9px V, max 1.5deg
          paintX(normX * -14);
          paintY(normY * -9);
          paintRotY(normX * 1.5);
          paintRotX(normY * -1.1);

          // Layer 8 (Interactive cursor studio light highlight)
          if (specEl) {
            specX?.(relX - rect.width * 0.5);
            specY?.(relY - rect.height * 0.5);
            specOpacity?.(0.65);
          }
        };

        const handleMouseLeave = () => {
          wallX(0);
          wallY(0);
          intX(0);
          intY(0);
          baseX(0);
          baseY(0);
          refX(0);
          refY(0);
          paintX(0);
          paintY(0);
          paintRotY(0);
          paintRotX(0);
          specOpacity?.(0);
        };

        heroEl.addEventListener("mousemove", handleMouseMove, { passive: true });
        heroEl.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          viewportObserver.disconnect();
          heroEl.classList.remove("hero-paused");
          heroEl.removeEventListener("mousemove", handleMouseMove);
          heroEl.removeEventListener("mouseleave", handleMouseLeave);
        };
      },
      heroRef
    );

    return () => mm.revert();
  }, [heroRef]);

  return (
    <div className="heroSceneStage" aria-hidden="true">
      {/* Layer 1: Base Clean Architectural Wall & Floor (Always visible from frame 0) */}
      <div ref={wallLayerRef} className="heroParallaxPlane heroLayerWall">
        <div className="heroArtworkBox">
          <Image
            src="/images/home/hero-clean-wall.jpg"
            alt=""
            fill
            priority
            decoding="sync"
            sizes="100vw"
            className="heroArtworkImg"
          />
        </div>
      </div>

      {/* Layer 2: Soft Top-Left Sunlight Rays & Moving Shadows */}
      <div className="heroSunRayGlow" />

      {/* Layer 3 & 4: Clean Interior Architecture, Furniture & Plants (Reveals Right -> Left strictly inside paint arch) */}
      <div
        ref={interiorLayerRef}
        className="heroParallaxPlane heroLayerInterior"
      >
        <div className="heroArtworkBox heroInteriorArchClip">
          <div className="heroInteriorSweepMask">
            <Image
              src="/images/home/hero-clean-interior.jpg"
              alt=""
              fill
              priority
              decoding="sync"
              sizes="100vw"
              className="heroArtworkImg"
            />
          </div>
        </div>
      </div>

      {/* Stage 5 Final Resting Composite: Exact Original Approved Hero Artwork */}
      <div
        ref={finalBaseRef}
        className="heroParallaxPlane heroLayerFinalComposite"
      >
        <div className="heroArtworkBox">
          <Image
            src="/images/home/hero-exact.jpg"
            alt="Sunlit architectural interior framed by a glossy red liquid paint wave"
            fill
            priority
            decoding="sync"
            sizes="100vw"
            className="heroArtworkImg"
          />
        </div>
      </div>

      {/* Layer 7: Floor Reflections (Reveals smoothly with paint) */}
      <div
        ref={reflectionLayerRef}
        className="heroParallaxPlane heroLayerReflection"
      >
        <div className="heroArtworkBox heroFloorReflectionMask">
          <Image
            src="/images/home/hero-exact.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="heroArtworkImg"
          />
        </div>
      </div>

      {/* Layer 5 & 6: Unified Continuous Red Paint Wave & Splash Droplets (Bottom-Left -> Upper-Right) */}
      <div
        ref={paintLayerRef}
        className="heroParallaxPlane heroPaintDepthPlane heroLayerPaint"
      >
        <div className="heroPaintFloatWrap">
          <div className="heroArtworkBox heroPaintUnifiedMask">
            <Image
              src="/images/home/hero-paint-wave.png"
              alt=""
              fill
              priority
              decoding="sync"
              sizes="100vw"
              className="heroArtworkImg"
            />
            <div className="heroPaintGlossSweep" />
          </div>
        </div>
      </div>

      {/* Layer 8: Interactive Cursor Lighting Highlight */}
      <div ref={specularRef} className="heroCursorLightOverlay" />

      {/* Subtle left readability protection */}
      <div className="heroReadabilityScrim" />
    </div>
  );
}
