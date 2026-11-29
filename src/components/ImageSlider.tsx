import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import { useState } from "react";
import { useNavigate } from "react-router";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "./ImageSlider.css";
import images from "./herosenarios";

const ImageSlider = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/blueberry/pre-game/" + images[activeIndex].name);
  };
  const [activeIndex, setActivatedIndex] = useState(0);
  return (
    <div className="image-slider">
      <Swiper
        modules={[Navigation, Pagination, Thumbs]}
        navigation
        pagination={{ clickable: true, progressbarOpposite: true }}
        loop={true}
        spaceBetween={10}
        onSlideChange={(swiper) => setActivatedIndex(swiper.realIndex)}
        className="main-slider"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <img src={image.src} alt={image.title} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="home-hero">
        <div className="home-hero-txt">
          <h2 className="home-hero-title">{images[activeIndex].title}</h2>
          <p className="home-hero-desscription">{images[activeIndex].description}</p>
        </div>
        <div className="btn-wrapper">
          <button className="btn" onClick={handleClick}>
            شروع پخش نقش
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
