"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomeScrollAnimator() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. AREAS OF EXPERTISE — Architectural Curtain Reveal + Image Scale Settle
      const expertiseSection = document.querySelector<HTMLElement>(
        ".AreasofExpertiseMain"
      );
      if (expertiseSection) {
        const heading = expertiseSection.querySelector<HTMLElement>(".heading");
        const cards = gsap.utils.toArray<HTMLElement>(
          ".AreasofExpertiseBox",
          expertiseSection
        );
        const cardImages = gsap.utils.toArray<HTMLElement>(
          ".AreasofExpertiseImage img",
          expertiseSection
        );
        const cardTitles = gsap.utils.toArray<HTMLElement>(
          ".AreasofExpertiseContent h3",
          expertiseSection
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: expertiseSection,
            start: "top 80%",
            once: true,
          },
        });

        if (heading) {
          tl.fromTo(
            heading,
            { x: -26, opacity: 0, clipPath: "inset(0 100% 0 0)" },
            {
              x: 0,
              opacity: 1,
              clipPath: "inset(0 0% 0 0)",
              duration: 0.8,
              ease: "power3.out",
              clearProps: "clipPath,transform",
            },
            0
          );
        }

        if (cards.length) {
          tl.fromTo(
            cards,
            { y: 38, opacity: 0, clipPath: "inset(100% 0 0 0)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0 0 0)",
              duration: 0.9,
              stagger: 0.13,
              ease: "power4.out",
              clearProps: "clipPath,transform",
            },
            0.12
          );
        }

        if (cardImages.length) {
          tl.fromTo(
            cardImages,
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.1,
              stagger: 0.13,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.12
          );
        }

        if (cardTitles.length) {
          tl.fromTo(
            cardTitles,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.13,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.35
          );
        }
      }

      // 2. TEKNOVACE DIFFERENCE — 3D Perspective Unfold + Scroll Zoom-In
      const diffBanner = document.querySelector<HTMLElement>(
        ".TeknovaceDifferenceBanner"
      );
      if (diffBanner) {
        const diffImg = diffBanner.querySelector<HTMLElement>(":scope > img");
        const diffHeading = diffBanner.querySelector<HTMLElement>(
          ".TeknovaceDifferenceHeading"
        );
        const diffLine = diffBanner.querySelector<HTMLElement>(
          ".horizontalline"
        );
        const diffParas = gsap.utils.toArray<HTMLElement>(
          ".TeknovaceDifferenceContent p",
          diffBanner
        );
        const diffBtn = diffBanner.querySelector<HTMLElement>(".ReusableButton");

        const diffTl = gsap.timeline({
          scrollTrigger: {
            trigger: diffBanner,
            start: "top 80%",
            once: true,
          },
        });

        diffTl.fromTo(
          diffBanner,
          {
            y: 36,
            scale: 0.96,
            rotateX: 4,
            opacity: 0,
            transformPerspective: 1200,
          },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out",
            clearProps: "transform",
          },
          0
        );

        if (diffImg) {
          gsap.fromTo(
            diffImg,
            { scale: 1 },
            {
              scale: 1.1,
              ease: "none",
              scrollTrigger: {
                trigger: diffBanner,
                start: "top 85%",
                end: "bottom 25%",
                scrub: 1.25,
              },
            }
          );
        }

        if (diffHeading) {
          diffTl.fromTo(
            diffHeading,
            { x: -24, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.22
          );
        }

        if (diffLine) {
          diffTl.fromTo(
            diffLine,
            { scaleX: 0, opacity: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.8,
              ease: "expo.out",
              clearProps: "transform",
            },
            0.35
          );
        }

        if (diffParas.length) {
          diffTl.fromTo(
            diffParas,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.14,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.45
          );
        }

        if (diffBtn) {
          diffTl.fromTo(
            diffBtn,
            { scale: 0.9, y: 12, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "back.out(1.5)",
              clearProps: "transform",
            },
            0.68
          );
        }
      }

      // 3. OUR TRUSTED PARTNERS — Horizontal Glide Entry (loop-safe)
      const partnersSection = document.querySelector<HTMLElement>(
        ".OurTrustedPartnersSection"
      );
      if (partnersSection) {
        const pHeading =
          partnersSection.querySelector<HTMLElement>(".heading");
        const pLine =
          partnersSection.querySelector<HTMLElement>(".horizontalline");
        const pSwiper = partnersSection.querySelector<HTMLElement>(
          ".OurTrustedPartnersSwiper"
        );

        const pTl = gsap.timeline({
          scrollTrigger: {
            trigger: partnersSection,
            start: "top 82%",
            once: true,
          },
        });

        if (pHeading) {
          pTl.fromTo(
            pHeading,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }

        if (pLine) {
          pTl.fromTo(
            pLine,
            { scaleX: 0, opacity: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.75,
              ease: "expo.out",
              clearProps: "transform",
            },
            0.12
          );
        }

        if (pSwiper) {
          pTl.fromTo(
            pSwiper,
            { x: 44, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.22
          );
        }
      }

      // 4. FAQ SECTION — Center-Out Divider + Cascading Editorial Slide-In
      const faqSection = document.querySelector<HTMLElement>(".FAQHomeMain");
      if (faqSection) {
        const fHeading =
          faqSection.querySelector<HTMLElement>("#faq-home-heading");
        const fDivider =
          faqSection.querySelector<HTMLElement>(".FAQHomeDivider");
        const fItems = gsap.utils.toArray<HTMLElement>(
          ".FAQHomeItem",
          faqSection
        );

        const fTl = gsap.timeline({
          scrollTrigger: {
            trigger: faqSection,
            start: "top 82%",
            once: true,
          },
        });

        if (fHeading) {
          fTl.fromTo(
            fHeading,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }

        if (fDivider) {
          fTl.fromTo(
            fDivider,
            { scaleX: 0, opacity: 0, transformOrigin: "center center" },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.85,
              ease: "expo.out",
              clearProps: "transform",
            },
            0.14
          );
        }

        if (fItems.length) {
          fTl.fromTo(
            fItems,
            { x: -22, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.09,
              ease: "power2.out",
              clearProps: "transform",
            },
            0.26
          );
        }
      }

      // 5. FOOTER — Converging Address Strip + Column Rise + Social Micro-Pop
      const footerEl = document.querySelector<HTMLElement>(".SiteFooter");
      if (footerEl) {
        const footerLine = footerEl.querySelector<HTMLElement>(
          ".SiteFooterRevealLine"
        );
        const addresses = gsap.utils.toArray<HTMLElement>(
          ".SiteFooterAddress",
          footerEl
        );
        const branchLink = footerEl.querySelector<HTMLElement>(
          ".SiteFooterBranchLink"
        );
        const footerCols = gsap.utils.toArray<HTMLElement>(
          ".SiteFooterBrand, .SiteFooterGroup, .SiteFooterHelp",
          footerEl
        );
        const socials = gsap.utils.toArray<HTMLElement>(
          ".SiteFooterSocialLink",
          footerEl
        );

        const footerTl = gsap.timeline({
          scrollTrigger: {
            trigger: footerEl,
            start: "top 92%",
            once: true,
          },
        });

        if (footerLine) {
          footerTl.fromTo(
            footerLine,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power2.inOut",
              clearProps: "transform",
            },
            0
          );
        }

        if (addresses.length) {
          footerTl.fromTo(
            addresses,
            { x: -18, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }

        if (branchLink) {
          footerTl.fromTo(
            branchLink,
            { x: 18, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.12
          );
        }

        if (footerCols.length) {
          footerTl.fromTo(
            footerCols,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.22
          );
        }

        if (socials.length) {
          footerTl.fromTo(
            socials,
            { scale: 0.65, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "back.out(1.7)",
              clearProps: "transform",
            },
            0.48
          );
        }
      }

      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, []);

  return null;
}
