"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function Slider({ images }) {
  return (
    <Swiper
      modules={[Navigation, Keyboard]}
      navigation
      keyboard={{ enabled: true }}
      slidesPerView={1}
      className="project-slider"
    >
      {images.map((src, index) => (
        <SwiperSlide key={index}>
          <div className="slide-inner">
            <img src={src} alt={`project image ${index + 1}`} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
