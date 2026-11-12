import "./HomePage.css";
import { useNavigate } from "react-router";
import ImageSlider from "../components/ImageSlider";
import { useState } from "react";
const HomePage = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/pre-game/zodiac");
  };

  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "../assets/mobile-main.png",
    "../assets/mobile-main.png",
    "../assets/mobile-main.png",
  ];

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  const previousImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="home-container">
      <ImageSlider></ImageSlider>
      <section className="home-hero">
        <div className="home-hero-img">
        
        
        </div>
        <div className="home-hero-txt">
          <h2 className="home-hero-title">سناریو کلاسیک</h2>
          <p className="home-hero-txt">
            اولین بار توسط دیمیتری دیویدف در سال هشتاد و شش میلادی، به عنوان یک
            تمرین گروهی برای دانشجویان دانشکده روانشناسی دانشگاه دولتی مسکو
            طراحی شد. این تمرین گروهی که به اسم مافیا یا گرگنما ساخته می‌شد،
            خیلی سریع جایش را به عنوان بازی محبوب شبانه‌ی دانشجویان دانشگاه مسکو
            باز کرد و کمتر از دو سال بعد، به تمام اروپا و بعد هم به آمریکا رسید
            و امروز یکی از شناخته شده‌ترین و پرطرفدارترین بازی‌های گروهی در
            سراسر جهان است.
          </p>
          <button className="btn" onClick={handleClick}>
            شروع پخش نقش
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
