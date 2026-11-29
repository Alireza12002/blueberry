import { useState } from "react";
import Card from "../components/Card";
import "./GamePage.css";
import DisplayCard from "../components/displayCard";
import { useLocation } from "react-router";
import shuffleCards from "../components/shuffleCard";
import {type cardType } from '../components/types'
import { useNavigate } from "react-router";

const GamePage = () => {
  
  const location = useLocation();
  
  const cards: cardType[] = location.state?.cards ?? [];
  const senario: string = location.state?.senario ?? "";
  
  const navigate = useNavigate()
  
  // let roles: { id: number; name: string; image: string; side: string }[] = [];

  switch (senario) {
    case "zodiac":
      // roles = zodiac_senario;
      break;
    case "godfather":
      // roles = godfather_senario;
      break;
    case "jack":
      // roles = jack_senario;
      break;

    default:
      return <h1>no senario with the given name</h1>;
  }


  const [shuffledCards, setShuffledCards] = useState(() => shuffleCards(cards));
  const [showingCard, setShowingCard] = useState<cardType | null>(null)
  const handleClick = (card: cardType) => {
    setShuffledCards((previousCards) => previousCards.filter((item) => item.id !== card.id))
    setShowingCard(card)
  };
  const handleChangeRules = () => navigate("/blueberry/pre-game/" + senario)
  const handleRestart = () => window.location.reload()
  return (<div className="wrapper-game">
    <div className="container-game">
      <div className="card-container">
        {shuffledCards.map((item) => 
          <Card key={item.id} onClick={() => handleClick(item)}></Card>
        )}
      </div>
      <div className="btn-container">
        <button className="btn-backPregame" onClick={() => handleChangeRules()}>تغییر افراد</button>
        <button className="btn-restart" onClick={() => handleRestart()}>پخش مجدد</button>
      </div>
      {showingCard && (
        <div>
          <DisplayCard
            onClose={() => setShowingCard(null)}
            card={showingCard}
          ></DisplayCard>
        </div>
      )}
    </div></div>
  );
};

export default GamePage;
