import Image from "next/image";

import FCIT from "@/../public/sliderImages/FCIT.webp";
import FCITHall from "@/../public/sliderImages/FCITHall.webp";
import roundabout from "@/../public/sliderImages/roundabout.webp";
import birdGate from "@/../public/sliderImages/birdGate.webp";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function PicSlides() {
  const images = [FCITHall, roundabout, FCIT, birdGate];
  return (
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
            className="object-cover object-center blur-xs"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
