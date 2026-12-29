"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import "@/css/header.css";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Trade Partners", href: "/trade-partners" },
  { label: "Media", href: "/media" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
];

const Header = () => {
  const pathname = usePathname();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const isMenuOpenRef = useRef(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    isMenuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);


 // Sticky Header on Scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpenRef.current) {
        return;
      }
      setIsSticky(window.scrollY > 200);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const scrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;
    const prevBodyTouchAction = document.body.style.touchAction;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.touchAction = "none";

    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;
      document.body.style.touchAction = prevBodyTouchAction;
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen && !isSearchOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isSearchOpen) {
          searchToggleRef.current?.focus();
        } else {
          menuToggleRef.current?.focus();
        }
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMenuOpen, isSearchOpen]);

  return (
    <header
      className={`site-header${isSticky ? " is-sticky" : ""}${isMenuOpen ? " is-menu-open" : ""}`}
    >
      {/* <div className="onload_mainbox">
        <div className="onload_logo"><Image src="/images/logo.svg" alt="" width={1800} height={1800} /></div>
        <div className="img1 img1"><Image src="/images/home/img1.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img2"><Image src="/images/home/img2.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img3"><Image src="/images/home/img3.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img4"><Image src="/images/home/img4.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img5"><Image src="/images/home/img5.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img6"><Image src="/images/home/img6.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img7"><Image src="/images/home/img7.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img8"><Image src="/images/home/img8.png" alt="" width={1800} height={1800} /></div>
        <div className="img1 img9"><Image src="/images/home/img9.png" alt="" width={1800} height={1800} /></div>
      </div> */}

      
      <div>
        <div className="site-header__utility">
          <div className="site-header__utility-inner">
            <Link className="site-header__utility-link" href="/b2b">
              <Image src="/images/B2B.svg" alt="" width={18} height={18} />
              <span>B2B</span>
            </Link>
            <Link className="site-header__utility-link" href="/trade-partners">
              <Image
                src="/images/Trade-Partners.svg"
                alt=""
                width={18}
                height={18}
              />
              <span>Trade Partners</span>
            </Link>
            <Link
              className="site-header__utility-link site-header__utility-link--account"
              href="/sign-in"
            >
              <Image src="/images/signin.svg" alt="" width={18} height={18} />
              <span>Sign In / Register</span>
            </Link>
          </div>
        </div>
        <div className="site-header__main">
          <div className="site-header__main-inner">
            <Link
              className="site-header__logo"
              href="/"
              aria-label="Teknovace Remmers home"
            >
              <Image
                src="/images/logo.svg"
                alt=""
                width={372}
                height={58}
                priority
              />
            </Link>

            <nav
              className={`site-header__navigation${isMenuOpen ? " is-open" : ""}`}
              id="primary-navigation"
              aria-label="Main navigation"
            >
              {navigationLinks.map(({ label, href }) => (
                <Link
                  className={`site-header__navigation-link${pathname === href ? " is-active" : ""}`}
                  href={href}
                  key={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="site-header__controls">
              <button
                ref={searchToggleRef}
                className="site-header__icon-button site-header__search-toggle"
                type="button"
                aria-label={isSearchOpen ? "Close search" : "Open search"}
                aria-expanded={isSearchOpen}
                aria-controls="header-search"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSearchOpen((open) => !open);
                }}
              >
                <Image src="/images/search.svg" alt="" width={18} height={18} />
              </button>
              <button
                ref={menuToggleRef}
                className={`site-header__icon-button site-header__menu-toggle${isMenuOpen ? " is-open" : ""}`}
                type="button"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                aria-controls="primary-navigation"
                onClick={() => {
                  setIsSearchOpen(false);
                  setIsMenuOpen((open) => !open);
                }}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
        <div
          className={`site-header__search-panel${isSearchOpen ? " is-open" : ""}`}
          id="header-search"
          aria-hidden={!isSearchOpen}
        >
          <label className="site-header__search-field">
            <Image src="/images/search.svg" alt="" width={16} height={16} />
            <input
              ref={searchInputRef}
              type="search"
              name="q"
              placeholder="Search..."
              aria-label="Search"
              tabIndex={isSearchOpen ? 0 : -1}
            />
          </label>
        </div>
      </div>
    </header>
  );
};

export default Header;
