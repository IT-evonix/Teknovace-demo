"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import "@/css/homepage.css";

const faqItems = [
  {
    question:
      "Our products ensure a colorful world, that is protected and beautiful.",
    answers: [
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora.",
    ],
  },
  {
    question:
      "Our warranty includes even highly challenging substrate like greasy & oily solid wood such as burma teak",
    answers: [
      "Warranty coverage depends on the substrate, selected coating system, surface preparation, and application conditions. Contact our team to confirm the right system for your project.",
    ],
  },
  {
    question:
      "Beautify the world by continuously developing colors which has greater aesthetical appeal. Starting from wide range",
    answers: [
      "Explore a wide selection of colors and finishes to find the look that works best for your space and project.",
    ],
  },
  {
    question:
      "We deliver the paints & coatings designed to give highest amount of protection wood, and decorative comes with warranty.",
    answers: [
      "Our paints and coatings are developed for protective and decorative applications. Product suitability and warranty depend on the surface and application requirements.",
    ],
  },
  {
    question:
      "Our R&D team works round the clock to develop products which could improve the protection and for this we employ.",
    answers: [
      "Our research and development team continually evaluates coating performance and works to improve product quality and protection.",
    ],
  },
];

const faqRevealStyles = `
  
`;

type FaqRevealEls = {
  heading: HTMLHeadingElement;
  divider: HTMLDivElement;
  items: HTMLDetailsElement[];
  icons: HTMLElement[];
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const setFaqRevealStart = (els: FaqRevealEls) => {
  gsap.set(els.heading, { yPercent: 110 });
  gsap.set(els.divider, { scaleX: 0, transformOrigin: "center center" });
  gsap.set(els.items, { x: -36, opacity: 0 });
  gsap.set(els.icons, { scale: 0, transformOrigin: "center center" });
};

const playFaqReveal = (els: FaqRevealEls) => {
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onComplete: () => {
      gsap.set([els.heading, els.divider, ...els.items, ...els.icons], {
        clearProps: "transform,opacity",
      });
    },
  });

  tl.to(els.heading, { yPercent: 0, duration: 0.75 })
    .to(els.divider, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 0.18)
    .to(els.items, { x: 0, opacity: 1, duration: 0.55, stagger: 0.1 }, 0.32)
    .to(
      els.icons,
      { scale: 1, duration: 0.4, stagger: 0.1, ease: "back.out(1.7)" },
      0.46
    );

  return tl;
};

const setFaqIconOpen = (item: HTMLDetailsElement, open: boolean, animate: boolean) => {
  const vertical = item.querySelector<HTMLElement>(".FAQHomeIconBarV");
  if (!vertical) {
    return;
  }

  if (!animate) {
    gsap.set(vertical, { scaleY: open ? 0 : 1 });
    return;
  }

  gsap.to(vertical, {
    scaleY: open ? 0 : 1,
    duration: 0.28,
    ease: "power2.inOut",
  });
};

const animateFaqAnswer = (
  item: HTMLDetailsElement,
  open: boolean
): Promise<void> => {
  const answer = item.querySelector<HTMLElement>(".FAQHomeAnswer");
  if (!answer) {
    item.open = open;
    return Promise.resolve();
  }

  if (prefersReducedMotion()) {
    item.open = open;
    setFaqIconOpen(item, open, false);
    gsap.set(answer, { clearProps: "height,opacity" });
    return Promise.resolve();
  }

  setFaqIconOpen(item, open, true);

  if (open) {
    item.open = true;
    gsap.set(answer, { height: 0, opacity: 0 });
    return new Promise((resolve) => {
      gsap.to(answer, {
        height: "auto",
        opacity: 1,
        duration: 0.42,
        ease: "power2.out",
        onComplete: () => {
          gsap.set(answer, { clearProps: "height,opacity" });
          resolve();
        },
      });
    });
  }

  return new Promise((resolve) => {
    gsap.to(answer, {
      height: 0,
      opacity: 0,
      duration: 0.32,
      ease: "power2.inOut",
      onComplete: () => {
        item.open = false;
        gsap.set(answer, { clearProps: "height,opacity" });
        resolve();
      },
    });
  });
};

const useFaqReveal = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const dividerRef = useRef<HTMLDivElement | null>(null);
  const accordionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const divider = dividerRef.current;
    const accordion = accordionRef.current;

    if (!section || !heading || !divider || !accordion) {
      return;
    }

    const items = Array.from(
      accordion.querySelectorAll<HTMLDetailsElement>(".FAQHomeItem")
    );
    const icons = Array.from(
      accordion.querySelectorAll<HTMLElement>(".FAQHomeIcon")
    );
    const els: FaqRevealEls = { heading, divider, items, icons };
    const mm = gsap.matchMedia();
    let timeline: gsap.core.Timeline | null = null;

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setFaqRevealStart(els);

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
            timeline = playFaqReveal(els);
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

  return { sectionRef, headingRef, dividerRef, accordionRef };
};

const toggleFaqItem = (
  item: HTMLDetailsElement,
  items: HTMLDetailsElement[],
  busyRef: { current: boolean }
) => {
  if (busyRef.current) {
    return;
  }

  busyRef.current = true;
  const shouldOpen = !item.open;
  const closing = items.filter((entry) => entry !== item && entry.open);

  const run = async () => {
    await Promise.all(closing.map((entry) => animateFaqAnswer(entry, false)));
    await animateFaqAnswer(item, shouldOpen);
    busyRef.current = false;
  };

  void run();
};

const useFaqAccordion = (accordionRef: RefObject<HTMLDivElement | null>) => {
  const busyRef = useRef(false);

  useEffect(() => {
    const accordion = accordionRef.current;
    if (!accordion) {
      return;
    }

    const items = Array.from(
      accordion.querySelectorAll<HTMLDetailsElement>(".FAQHomeItem")
    );
    items.forEach((item) => setFaqIconOpen(item, item.open, false));

    const onSummaryClick = (event: Event) => {
      const summary = event.currentTarget as HTMLElement;
      const item = summary.closest<HTMLDetailsElement>(".FAQHomeItem");
      if (!item) {
        return;
      }
      event.preventDefault();
      toggleFaqItem(item, items, busyRef);
    };

    const onSummaryKeyDown = (event: Event) => {
      const keyboardEvent = event as KeyboardEvent;
      if (keyboardEvent.key !== "Enter" && keyboardEvent.key !== " ") {
        return;
      }
      const summary = event.currentTarget as HTMLElement;
      const item = summary.closest<HTMLDetailsElement>(".FAQHomeItem");
      if (!item) {
        return;
      }
      keyboardEvent.preventDefault();
      toggleFaqItem(item, items, busyRef);
    };

    const summaries = Array.from(
      accordion.querySelectorAll<HTMLElement>(".FAQHomeQuestion")
    );
    summaries.forEach((summary) => {
      summary.addEventListener("click", onSummaryClick);
      summary.addEventListener("keydown", onSummaryKeyDown);
    });

    return () => {
      summaries.forEach((summary) => {
        summary.removeEventListener("click", onSummaryClick);
        summary.removeEventListener("keydown", onSummaryKeyDown);
      });
    };
  }, [accordionRef]);
};

const FAQHome = () => {
  const { sectionRef, headingRef, dividerRef, accordionRef } = useFaqReveal();
  useFaqAccordion(accordionRef);

  return (
    <section
      ref={sectionRef}
      className="FAQHomeMain"
      aria-labelledby="faq-home-heading"
    >
      <style>{faqRevealStyles}</style>
      <div className="container">
        <div className="FAQHomeHeadingClip">
          <h2 ref={headingRef} className="heading" id="faq-home-heading">
            Your Questions, Our Solutions
          </h2>
        </div>
        <div ref={dividerRef} className="FAQHomeDivider" aria-hidden="true" />

        <div ref={accordionRef} className="FAQHomeAccordion">
          {faqItems.map((item, index) => (
            <details
              className="FAQHomeItem"
              key={item.question}
              name="homepage-faq"
              open={index === 0}
            >
              <summary className="FAQHomeQuestion">
                {item.question}
                <span className="FAQHomeIcon" aria-hidden="true">
                  <span className="FAQHomeIconBar FAQHomeIconBarH" />
                  <span className="FAQHomeIconBar FAQHomeIconBarV" />
                </span>
              </summary>
              <div className="FAQHomeAnswer">
                {item.answers.map((answer) => (
                  <p key={answer}>{answer}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQHome;
