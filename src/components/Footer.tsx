"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "@/css/header.css";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/teknovace/",
    image: "/images/fb.svg",
    width: 9,
    height: 17,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/teknovace/",
    image: "/images/linkdin.svg",
    width: 18,
    height: 18,
  },
  {
    name: "X",
    href: "https://x.com/teknovace",
    image: "/images/x.svg",
    width: 18,
    height: 18,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@teknovace",
    image: "/images/youtube.svg",
    width: 20,
    height: 16,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/teknovace/",
    image: "/images/insta.svg",
    width: 20,
    height: 20,
  },
];

const footerGroups = [
  {
    title: "Our Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Careers", href: "/careers" },
      { label: "Media", href: "/media" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Products & Solutions",
    links: [
      { label: "Wood Coatings", href: "/products/wood-coatings" },
      { label: "Decorative", href: "/products/decorative" },
      { label: "Industrial", href: "/products/industrial" },
      {
        label: "Construction Chemicals",
        href: "/products/construction-chemicals",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "How-To Guides", href: "/resources/how-to-guides" },
      {
        label: "Paint & Stain Calculator",
        href: "/resources/paint-stain-calculator",
      },
      { label: "Color Archive", href: "/resources/color-archive" },
      { label: "Safety Information", href: "/resources/safety-information" },
    ],
  },
];

const footerRevealStyles = `
  
`;

type FooterRevealEls = {
  footer: HTMLElement;
  line: HTMLDivElement;
  locations: HTMLElement;
  pins: HTMLElement[];
  logo: HTMLElement;
  socials: HTMLElement[];
  columns: HTMLElement[];
  bottom: HTMLElement;
};

const collectFooterRevealEls = (
  footer: HTMLElement,
  line: HTMLDivElement
): FooterRevealEls | null => {
  const locations = footer.querySelector<HTMLElement>(".SiteFooterLocations");
  const logo = footer.querySelector<HTMLElement>(".SiteFooterLogo");
  const bottom = footer.querySelector<HTMLElement>(".SiteFooterBottomInner");
  const pins = Array.from(
    footer.querySelectorAll<HTMLElement>(
      ".SiteFooterAddress, .SiteFooterBranchLink"
    )
  );
  const socials = Array.from(
    footer.querySelectorAll<HTMLElement>(".SiteFooterSocialLink")
  );
  const columns = Array.from(
    footer.querySelectorAll<HTMLElement>(".SiteFooterGroup, .SiteFooterHelp")
  );

  if (!locations || !logo || !bottom || pins.length === 0) {
    return null;
  }

  return { footer, line, locations, pins, logo, socials, columns, bottom };
};

const setFooterRevealStart = (els: FooterRevealEls) => {
  gsap.set(els.line, { scaleX: 0, transformOrigin: "left center" });
  gsap.set(els.locations, { y: 26, opacity: 0 });
  gsap.set(els.pins, { y: -22, opacity: 0 });
  gsap.set(els.logo, { clipPath: "inset(0 100% 0 0)", x: -18 });
  gsap.set(els.socials, { scale: 0.35, opacity: 0, rotate: -28 });
  gsap.set(els.columns, { y: 28, opacity: 0 });
  gsap.set(els.bottom, { y: 14, opacity: 0 });
};

const playFooterReveal = (els: FooterRevealEls) => {
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: () => {
      gsap.set(
        [
          els.line,
          els.locations,
          ...els.pins,
          els.logo,
          ...els.socials,
          ...els.columns,
          els.bottom,
        ],
        { clearProps: "transform,opacity,clipPath" }
      );
    },
  });

  tl.to(els.line, { scaleX: 1, duration: 0.85, ease: "power2.inOut" })
    .to(els.locations, { y: 0, opacity: 1, duration: 0.55 }, 0.12)
    .to(
      els.pins,
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.12, ease: "back.out(1.6)" },
      0.22
    )
    .to(
      els.logo,
      { clipPath: "inset(0 0% 0 0)", x: 0, duration: 0.8, ease: "power2.inOut" },
      0.38
    )
    .to(
      els.socials,
      {
        scale: 1,
        opacity: 1,
        rotate: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "back.out(1.8)",
      },
      0.62
    )
    .to(els.columns, { y: 0, opacity: 1, duration: 0.55, stagger: 0.1 }, 0.58)
    .to(els.bottom, { y: 0, opacity: 1, duration: 0.45 }, 0.95);

  return tl;
};

const useFooterReveal = () => {
  const footerRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const line = lineRef.current;

    if (!footer || !line) {
      return;
    }

    const els = collectFooterRevealEls(footer, line);

    if (!els) {
      return;
    }

    const mm = gsap.matchMedia();
    let timeline: gsap.core.Timeline | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setFooterRevealStart(els);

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
            timeline = playFooterReveal(els);
            observer?.disconnect();
          },
          { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
        );
        observer.observe(footer);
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

  return { footerRef, lineRef };
};

const Footer = () => {
  const { footerRef, lineRef } = useFooterReveal();

  return (
    <footer ref={footerRef} className="SiteFooter">
      <style>{footerRevealStyles}</style>
      <div ref={lineRef} className="SiteFooterRevealLine" aria-hidden="true" />
      <div className="SiteFooterLocations">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="SiteFooterLocationsInner">
            <p className="SiteFooterAddress">
              <Image src="/images/location.svg" alt="" width={18} height={26} />
              <span>
                Gat No-33, Barmukh Estate, AP-Bebadohal, Tal: Maval, Dist: Pune
                - 410506
              </span>
            </p>
            <p className="SiteFooterAddress">
              <Image src="/images/location.svg" alt="" width={18} height={26} />
              <span>
                Gat No 354, Village Dhamane, Tal: Maval, Dist: Pune - 410506
              </span>
            </p>
            <a className="SiteFooterBranchLink" href="/branches">
              <Image src="/images/location.svg" alt="" width={18} height={26} />
              <span>Explore All Branches</span>
            </a>
          </div>
        </div>
      </div>

      <div className="SiteFooterMain">
        <div className="container">
          <div className="SiteFooterGrid">
            <div className="SiteFooterBrand">
              <Link
                className="SiteFooterLogo"
                href="/"
                aria-label="Teknovace Remmers home"
              >
                <Image src="/images/logo.svg" alt="" width={296} height={45} />
              </Link>

              <div className="SiteFooterSocials" aria-label="Social media">
                {socialLinks.map((social) => (
                  <a
                    className="SiteFooterSocialLink"
                    href={social.href}
                    key={social.name}
                    aria-label={social.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Image
                      src={social.image}
                      alt=""
                      width={social.width}
                      height={social.height}
                    />
                  </a>
                ))}
              </div>
            </div>

            {footerGroups.map((group) => (
              <nav
                className="SiteFooterGroup"
                aria-label={group.title}
                key={group.title}
              >
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>
                        <span aria-hidden="true">›</span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="SiteFooterHelp">
              <h2>We&apos;re Here to Help</h2>
              <ul>
                <li>
                  <Image
                    src="/images/phone.svg"
                    alt=""
                    width={24}
                    height={24}
                  />
                  <a href="tel:+919765069184">
                    {/* Connect with us
                    <br /> */}
                    +91 9765069184
                  </a>
                </li>
                <li>
                  <Image src="/images/msg.svg" alt="" width={24} height={20} />
                  <a href="mailto:Info@teknovace.com">Info@teknovace.com</a>
                </li>
                <li>
                  <Image src="/images/msg.svg" alt="" width={24} height={20} />
                  <a href="mailto:Sales@teknovace.com">Sales@teknovace.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="SiteFooterBottom">
        <div className="container">
          <div className=" SiteFooterBottomInner">
            <p>Copyright © 2026 Teknovace. All rights reserved.</p>
            <p className="SiteFooterCredit">
              Crafted by
              <a
                href="https://www.evonix.co/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Evonix website (opens in a new tab)"
              >
                <Image
                  className="SiteFooterEvonixLogo"
                  src="/images/Evonix.webp"
                  alt=""
                  width={150}
                  height={36}
                />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
