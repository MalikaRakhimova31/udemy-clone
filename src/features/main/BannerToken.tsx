"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Container from "@/shared/components/Container";

const SLIDE_INTERVAL = 5000; // 10s

const IMAGES = [
  "/images/banner-1.webp",
  "/images/banner-2.webp",
  "/images/banner-3.webp",
  "/images/banner-4.webp",
  "/images/banner-6.webp",
];

export default function BannerToken() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMAGES.length);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  return (
    <Container>
      <div className="relative w-full h-[460px] overflow-hidden">
        {IMAGES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`Banner ${i + 1}`}
            fill
            priority={i === 0}
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              i === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </Container>
  );
}
