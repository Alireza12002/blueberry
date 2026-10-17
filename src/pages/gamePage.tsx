import alcopon from "../assets/alcopon.png";
import bomber from "../assets/bomber.png";
import magician from "../assets/magician.png";
import guard from "../assets/guard.png";
import ocean from "../assets/ocean.png";
import gunner from "../assets/gunner.png";
import pro from "../assets/pro.png";
import detective from "../assets/detective.png";
import doctor from "../assets/doctor.png";
import citizen from "../assets/citizen.png";
import zodiac from "../assets/zodiac.png";

import { useState } from "react";
import Card from "../components/Card";
import "./GamePage.css";
import DisplayCard from "../components/displayCard";

const GamePage = () => {
  const cardselection = [
    { name: "آل کاپون", image: alcopon },
    { name: "بمب‌گذار", image: bomber },
    { name: "جادوگر", image: magician },
    { name: "زودیاک", image: zodiac },
    { name: "محافظ", image: guard },
    { name: "اوشن", image: ocean },
    { name: "تفنگدار", image: gunner },
    { name: "تفنگدار حرفه‌ای", image: pro },
    { name: "کارآگاه", image: detective },
    { name: "دکتر", image: doctor },
    { name: "شهروند", image: citizen },
  ];
  const [showCard, setShowCard] = useState(false);
  const handleClick = () => {
    setShowCard(true);
  };
  return (
    <div className="container-game">
      <div className="card-container">
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
        <Card onClick={handleClick}></Card>
      </div>
      <div className="btn-container">
        {" "}
        <button className="btn-game">پخش مجدد</button>
      </div>
      {showCard && (
        <div>
          <DisplayCard
            onClose={() => setShowCard(false)}
            card={
              cardselection[Math.floor(Math.random() * cardselection.length)]
            }
          ></DisplayCard>
        </div>
      )}
    </div>
  );
};

export default GamePage;
