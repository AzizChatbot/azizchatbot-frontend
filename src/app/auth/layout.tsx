"use client";

import Image from "next/image";

import FCIT from "@/../public/images/FCIT.webp";
import FCITHall from "@/../public/images/FCITHall.webp";
import roundabout from "@/../public/images/roundabout.webp";
import birdGate from "@/../public/images/birdGate.webp";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const images = [FCITHall, roundabout, FCIT, birdGate];
  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="w-full md:w-1/2 flex items-center justify-center h-full">
        {children}
      </div>
      <div className="hidden md:block w-full md:w-1/2 h-full overflow-hidden relative">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="w-full h-full"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <Image
                src={image}
                alt="KAU"
                fill
                className="object-cover object-center blur-sm"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
