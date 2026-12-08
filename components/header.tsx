"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { Icon } from "./icon";

const sections = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
];

export function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(home ? "home" : "projects");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    const anchors = sections.map(({ id }) => document.getElementById(id));
    function update() {
      setScrolled(window.scrollY > 24);
      if (!home) return;
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      let current = sections[0].id;
      for (const element of anchors) {
        if (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.32
        )
          current = element.id;
      }
      setActive(bottom ? "experience" : current);
    }
    function resize() {
      if (window.innerWidth > 760) setOpen(false);
      update();
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header
      ref={header}
      id="header"
      className={`${open ? "open" : ""} ${scrolled ? "scrolled" : ""}`}
    >
      <div className="wrap nav">
        <Link
          className="brand"
          href="/#home"
          aria-label={`${profile.name}, home`}
          onClick={close}
        >
          <Image
            src="/assets/cat.svg"
            width={42}
            height={38}
            alt=""
            loading="eager"
          />
          {profile.brand}
        </Link>
        <nav id="links" aria-label="Main">
          {sections.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={close}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          <a href="#contact" className="btn contact" onClick={close}>
            <Icon name="mail" />
            Contact
          </a>
          <button
            ref={toggle}
            type="button"
            id="hamburger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="links"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
