"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "@/css/homepage.css";

type ReusableButtonProps = {
  text: string;
  href: string;
  color?: string;
};

const ReusableButton = ({
  text,
  href,
  color = "#ffffff",
}: ReusableButtonProps) => (
  <a
    className="ReusableButton"
    href={href}
    style={{ "--button-color": color } as CSSProperties}
  >
    {text}
  </a>
);

const differenceRevealStyles = `
  
`;

type RevealEls = {
  container: HTMLDivElement;
  sheen: HTMLDivElement;
  image: HTMLElement;
  heading: HTMLDivElement;
  line: HTMLHRElement;
  copy: HTMLParagraphElement[];
};

const setDifferenceRevealStart = (els: RevealEls) => {
  gsap.set(els.container, {
    clipPath: "polygon(0% 0%, 0% 0%, 10% 100%, 0% 100%)",
    y: 42,
  });
  gsap.set(els.image, { scale: 1.2, x: 36 });
  gsap.set(els.sheen, { xPercent: -130 });
  gsap.set(els.heading, { y: 30, opacity: 0 });
  gsap.set(els.line, { scaleX: 0, transformOrigin: "left center" });
  gsap.set(els.copy, { y: 20, opacity: 0 });
};

const playDifferenceReveal = (els: RevealEls) => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(els.container, {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    y: 0,
    duration: 1.2,
    ease: "power2.inOut",
  })
    .to(els.image, { scale: 1, x: 0, duration: 1.7, ease: "power2.out" }, 0.08)
    .to(els.sheen, { xPercent: 130, duration: 1.3, ease: "power1.inOut" }, 0.32)
    .to(els.heading, { y: 0, opacity: 1, duration: 0.7 }, 0.42)
    .to(els.line, { scaleX: 1, duration: 0.65 }, 0.58)
    .to(els.copy[0], { y: 0, opacity: 1, duration: 0.55 }, 0.74)
    .to(els.copy[1], { y: 0, opacity: 1, duration: 0.55 }, 0.9)
  return tl;
};

const useDifferenceReveal = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLHRElement | null>(null);
  const copyOneRef = useRef<HTMLParagraphElement | null>(null);
  const copyTwoRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const sheen = sheenRef.current;
    const heading = headingRef.current;
    const line = lineRef.current;
    const copyOne = copyOneRef.current;
    const copyTwo = copyTwoRef.current;
    const image = container?.querySelector("img") ?? null;

    if (!section || !container || !sheen || !heading || !line || !copyOne || !copyTwo || !image) {
      return;
    }

    const els: RevealEls = {
      container,
      sheen,
      image,
      heading,
      copy: [copyOne, copyTwo],
      line,
      
    };

    const mm = gsap.matchMedia();
    let timeline: gsap.core.Timeline | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setDifferenceRevealStart(els);

      let observer: IntersectionObserver | null = null;

      const startObserving = () => {
        if (observer) {
          return;
        }
        observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) {
              return;
            }
            timeline = playDifferenceReveal(els);
            observer?.disconnect();
          },
          { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
        );
        observer.observe(section);
      };

      if (
        document.documentElement.getAttribute("data-preloader") === "active"
      ) {
        window.addEventListener("teknovace:preloader-done", startObserving, {
          once: true,
        });
        if (
          document.documentElement.getAttribute("data-preloader") !== "active"
        ) {
          startObserving();
        }
      } else {
        startObserving();
      }

      return () => {
        window.removeEventListener("teknovace:preloader-done", startObserving);
        observer?.disconnect();
        timeline?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return {
    sectionRef,
    containerRef,
    sheenRef,
    headingRef,
    lineRef,
    copyOneRef,
    copyTwoRef,
  };
};

const TeknovaceDifference = () => {
  const {
    sectionRef,
    containerRef,
    sheenRef,
    headingRef,
    lineRef,
    copyOneRef,
    copyTwoRef,
  } = useDifferenceReveal();

  return (
    <section ref={sectionRef} className="TeknovaceDifferenceMain">
      <style>{differenceRevealStyles}</style>
      <div className="container-fluid">
        <div ref={containerRef} className="TeknovaceDifferenceContainer">
        <div className="TeknovaceDifferenceBanner">
          <Image
            src="/images/home/Teknovace-Difference.webp"
            alt="A premium modern interior"
            fill
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 1280px"
          />
          <div ref={sheenRef} className="TeknovaceDifferenceSheen" aria-hidden="true" />

          <div className="TeknovaceDifferenceContent">
            <div ref={headingRef} className="heading TeknovaceDifferenceHeading">
              Experience the Teknovace Difference
            </div>
            <hr ref={lineRef} className="w-100 horizontalline"/>
            <p ref={copyOneRef}>
              We innovate, develop & manufacture paints & coatings touching
              almost each & every aspect of our life. To ensure our constant
              focus on entire spectrum of products we have divided our group
              into three verticals:1. Wood Coatings 2. Decorative Paints 3.
              Automotive & Industrial Coatings.
            </p>
            <p ref={copyTwoRef}>
              For instance, our latest product offering based on nanotechnology
              giving improved protection & color retention against exterior
              exposure wherein we can give warranty to wood protected with our
              coatings against direct exposure to sun and rain.
            </p>

            <ReusableButton text="Read More" href="/about-us" color="#fff" />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default TeknovaceDifference;
