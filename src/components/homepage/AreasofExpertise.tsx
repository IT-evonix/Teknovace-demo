"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "@/css/homepage.css";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const expertiseAreas = [
  {
    title: "Wood Coating",
    href: "/products/wood-coatings",
    // description: "Durable finishes that protect and enhance natural wood surfaces.",
    image: "/images/home/Wood-Coating.webp",
  },
  {
    title: "Construction Chemicals",
    href: "/products/construction-chemicals",
    // description: "Reliable chemical solutions that strengthen modern construction.",
    image: "/images/home/Construction-Chemicals.webp",
  },
  {
    title: "Decorative Enhancing",
    href: "/products/decorative",
    // description: "Premium textures and colors for refined interior and exterior spaces.",
    image: "/images/home/Decorative-Enhancing.webp",
  },
  {
    title: "Industrial Paints",
    href: "/products/industrial",
    // description: "High-performance coating solutions for demanding environments.",
    image: "/images/home/Industrial-Paints.webp",
  },
];

const AreasofExpertise = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const startObserving = () => {
      if (!sectionRef.current || observer) {
        return;
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer?.disconnect();
          }
        },
        {
          root: null,
          rootMargin: "-40% 0px -40% 0px",
          threshold: 0,
        }
      );

      observer.observe(sectionRef.current);
    };

    if (document.documentElement.getAttribute("data-preloader") === "active") {
      window.addEventListener("teknovace:preloader-done", startObserving, {
        once: true,
      });
      if (document.documentElement.getAttribute("data-preloader") !== "active") {
        startObserving();
      }
    } else {
      startObserving();
    }

    return () => {
      window.removeEventListener("teknovace:preloader-done", startObserving);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="AreasofExpertiseMain"
      aria-labelledby="expertise-heading"
    >
      <div className="container">
        <div className="heading" id="expertise-heading">
          Our Areas of Expertise
        </div>
      </div>
      <div className="container-fluid">
        <div className="AreasofExpertiseDesktop">
          <div className="AreasofExpertiseinner">
            {expertiseAreas.map((area, index) => (
              <article
                className={`AreasofExpertiseBox ${
                  isVisible ? "expertise-animate" : ""
                }`}
                key={area.title}
                style={{
                  transitionDelay: `${index * 0.25}s`,
                }}
              >
                <Link className="AreasofExpertiseLink" href={area.href}>
                  <div className="AreasofExpertiseImage">
                    <Image
                      src={area.image}
                      alt={area.title}
                      width={533}
                      height={746}
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="AreasofExpertiseContent">
                    <h3>{area.title}</h3>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        <div className="AreasofExpertiseMobileSlider">
          <Swiper
            className="AreasofExpertiseSwiper"
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={16}
            loop
            speed={600}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
          >
            {expertiseAreas.map((area) => (
              <SwiperSlide key={`mobile-${area.title}`}>
                <article className="AreasofExpertiseBox expertise-animate">
                  <Link className="AreasofExpertiseLink" href={area.href}>
                    <div className="AreasofExpertiseImage">
                      <Image
                        src={area.image}
                        alt={area.title}
                        width={533}
                        height={746}
                        loading="lazy"
                        sizes="100vw"
                      />
                    </div>
                    <div className="AreasofExpertiseContent">
                      <h3>{area.title}</h3>
                    </div>
                  </Link>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default AreasofExpertise;
