"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../../public/assets/images/auth/logo.svg"

interface ImageSliderProps {
  images: Array<{
    src: string;
    alt: string;
  }>;
}

export function ImageSlider({ images }: ImageSliderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-6 left-14 z-30">
        <Image width={150} height={50} alt="logo" src={logo} className="brightness-0 invert object-contain" />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10" />

      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentImageIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            className="object-cover brightness-75"
            priority={index === 0}
          />
        </div>
      ))}

    </div>
  );
}