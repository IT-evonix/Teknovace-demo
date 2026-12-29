"use client";

import Image from "next/image";
import { useRef } from "react";
import "@/css/homepage.css";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";

const trustedPartnerStories = [
  {
    title: "Teknovace at Indiawood Exhibition 2024 - 22nd",
    image: "/images/home/Trusted-Partners1.webp",
  },
  {
    title: "Ludhiana 2nd February - 5th February, 2024",
    image: "/images/home/Trusted-Partners2.webp",
  },
  {
    title: "ET Business Excellence award 2024 by Economic Times",
    image: "/images/home/Trusted-Partners3.webp",
  },
  {
    title: "Newly launched ultra-premium range of Waterbased Chrome",
    image: "/images/home/Trusted-Partners4.webp",
  },
];

const carouselStories = [...trustedPartnerStories, ...trustedPartnerStories];

const OurTrustedPartners = () => {
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <section
      className="OurTrustedPartnersSection"
      aria-label="Trusted partners and company updates"
    >
      <div className="container">
        <div className="heading">Our Trusted Partners</div>
        <hr style={{ borderTop: "1px solid #ccc" }} className="w-100 mb-4 mb-md-5 horizontalline" />
        <Swiper
          className="OurTrustedPartnersSwiper"
          modules={[Autoplay]}
          loop
          speed={600}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={24}
          slidesPerView={1}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          breakpoints={{
            576: { slidesPerView: 2 },
            768: { slidesPerView: 2 },
            991: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
        >
          {carouselStories.map((story, index) => (
            <SwiperSlide key={`${story.image}-${index}`}>
              <article className="OurTrustedPartnersCard">
                <div className="OurTrustedPartnersImage">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 575px) calc(100vw - 32px), (max-width: 990px) calc(50vw - 24px), (max-width: 1199px) calc(33vw - 24px), calc(25vw - 24px)"
                  />
                </div>
                <div className="OurTrustedPartnersContent">
                  <h2>{story.title}</h2>
                  <a
                    className="ReusableButton OurTrustedPartnersReadMore"
                    href="/about-us"
                  >
                    Read More
                  </a>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="OurTrustedPartnersControls">
          <button
            type="button"
            className="OurTrustedPartnersArrow"
            aria-label="Previous updates"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="OurTrustedPartnersArrow"
            aria-label="Next updates"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurTrustedPartners;
