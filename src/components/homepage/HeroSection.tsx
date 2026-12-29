"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import "@/css/header.css";

export default function HeroSection() {
  const backRef = useRef<HTMLDivElement | null>(null);
  const redRef = useRef<HTMLDivElement | null>(null);
  const sofaRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLDivElement | null>(null);
  const line2Ref = useRef<HTMLDivElement | null>(null);
  const subRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const backEl = backRef.current;
    const redEl = redRef.current;
    const sofaEl = sofaRef.current;
    const line1El = line1Ref.current;
    const line2El = line2Ref.current;
    const subEl = subRef.current;
    const ctaEl = ctaRef.current;

    if (!backEl || !redEl || !sofaEl || !line1El || !line2El || !subEl || !ctaEl) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(backEl, { opacity: 0, scale: 2.08, x: 36 });
      gsap.set(redEl, {
        clipPath: "polygon(-20% 120%, -20% 120%, -40% 140%, -40% 140%)",
        y: 24,
      });
      gsap.set(sofaEl, { opacity: 0, x: 190, y: 0, scale: 0.96 });
      gsap.set([line1El, line2El], { y: "110%" });
      gsap.set(subEl, { opacity: 0, y: 18 });
      gsap.set(ctaEl, { opacity: 0, y: 22 });

      const waitForPreloader =
        document.documentElement.getAttribute("data-preloader") === "active";

      const idle = gsap.to(redEl, {
        y: -7,
        duration: 5.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        paused: waitForPreloader,
      });

      // BANNER-TEXT-LINE-ANIMATION
      tl.to(backEl, {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1.25, // BACKGROUND-IMAGE-ANIMATION
      })
        .to(
          redEl,
          {
            clipPath: "polygon(-20% -20%, 120% -20%, 120% 120%, -20% 120%)",
            y: 0,
            duration: 2, // RED-IMAGE-CREATE-ANIMATION
            ease: "power2.inOut",
          },
          0.2 // RED-IMAGE-SHOW-ANIMATION
        )
        .to(
          sofaEl,
          {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 1,
          },
          1.6
        )
        .to(line1El, { y: "0%", duration: 1 }, 2)
        .to(line2El, { y: "0%", duration: 1 }, 2.5)
        .to(subEl, { opacity: 1, y: 0, duration: 0.7 }, 2)
        .to(ctaEl, { opacity: 1, y: 0, duration: 0.65 }, 3)
        .call(
          () => {
            idle.play();
          },
          undefined,
          2.5
        );

      const startHero = () => {
        if (tl.paused()) {
          tl.play(0);
        }
      };

      if (waitForPreloader) {
        window.addEventListener("teknovace:preloader-done", startHero, {
          once: true,
        });
        if (
          document.documentElement.getAttribute("data-preloader") !== "active"
        ) {
          startHero();
        }
      }

      return () => {
        window.removeEventListener("teknovace:preloader-done", startHero);
        tl.kill();
        idle.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="mainbanner_Section">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <div className="banner_mainbox">
              
              <div ref={redRef} className="banner_redimg">
                <Image
                  src="/images/home/banner-red2.png"
                  alt=""
                  width={1800}
                  height={1800}
                  priority
                />
              </div>
              <div ref={backRef} className="banner_backimg">
                <Image
                  src="/images/home/wall.png"
                  alt=""
                  width={1800}
                  height={1800}
                  priority
                />
              </div>
              <div ref={sofaRef} className="banner_sofaimg">
                <Image
                  src="/images/home/sofa3.png"
                  alt=""
                  width={1800}
                  height={1800}
                  priority
                />
              </div>
              <div className="banner_textbox">
                <div className="banner_text1_clip">
                  <div ref={line1Ref} className="banner_text1">
                    Surfaces That
                  </div>
                </div>
                <div className="banner_text1_clip mb-5">
                  <div ref={line2Ref} className="banner_text1">
                    Inspire
                  </div>
                </div>
                <div ref={subRef} className="banner_text2 mb-4">
                  Explore advanced interior and exterior coating solutions
                  crafted to elevate aesthetics and protect surfaces..
                </div>
                <div ref={ctaRef} className="banner_cta">
                  <Link href="/solutions" className="heroPrimaryBtn">
                    <span>Explore Our Solutions</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
