
import { useState } from "react";
import mobileMain from "../assets/mobile-main.png"
import mobileSecond from "../assets/mobile-secondary.png"
import mobileThird from "../assets/mobile-third.png"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";

import "./ImageSlider.css";

  const images = [
   mobileMain,
   mobileSecond,
   mobileThird
  ];

const ImageSlider = () => {
  const [thumbsSwiper, setThumbsSwiper] =
    useState<SwiperClass | null>(null);

  return (
    <div className="image-slider">

      {/* Main Slider */}
      <Swiper
        modules={[Navigation, Pagination, Thumbs]}
        navigation
        pagination={{ clickable: true, progressbarOpposite: true }}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed
            ? thumbsSwiper
            : null,
        }}
        loop={true}
        spaceBetween={10}
        className="main-slider"
      >
        {images.map((image, index) => (
          <SwiperSlide key={image}>
            <img src={image} alt={`Image ${index + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnail Slider */}
      {/* <Swiper
        modules={[Thumbs]}
        onSwiper={setThumbsSwiper}
        watchSlidesProgress
        spaceBetween={10}
        slidesPerView={4}
        className="thumbnail-slider"
      >
        {images.map((image, index) => (
          <SwiperSlide key={image}>
            <img src={image} alt={`Thumbnail ${index + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper> */}

    </div>
  );
};

export default ImageSlider;
