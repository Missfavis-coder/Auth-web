"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import logo from "../../public/assets/images/auth/logo.svg"

interface ImageSliderProps {
  images: Array<{
    src: string;
    alt: string;
  }>;
  contentData: Array<{
    title: string;
    description: string;
  }>;
}

export function ImageSlider({ images, contentData }: ImageSliderProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % images.length);
      setCurrentTextIndex(prev => (prev + 1) % contentData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length, contentData.length]);

  return (
    <div className="relative w-full h-full">
      {/* Logo at top */}
      <div className="absolute top-6 left-14 z-30">
        <Image width={150} height={50} alt="logo" src={logo} className="brightness-0 invert object-contain" />
      </div>
      
      {/* Gradient Overlay */}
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

      {/* Content Overlay */}
      
      <div className="absolute inset-0 flex flex-col justify-end mb-[5rem] px-4 xs:px-6 sm:px-8 md:px-12 z-20">
          
        <div className=" relative h-[150px] sm:h-[180px] md:h-[200px]">
          {contentData.map((content, index) => (
            <div
              key={index}
              className={`absolute transition-all duration-700 ${
                currentTextIndex === index
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-4"
              }`}
            >
              <h2 className="text-2xl xs:text-3xl sm:text-3xl md:text-4xl xl:text-4xl font-bold text-white mb-2 md:mb-4">
                {content.title}
              </h2>
              <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-3xl text-white/90 line-clamp-3 md:line-clamp-none">
                {content.description}
              </p>
            </div>
          ))}
        </div>


      </div>
    </div>
  );
}