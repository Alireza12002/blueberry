import a from "../assets/image.webp";
import "./card.css";

interface props {
  onClick: () => void;
}
const Card = ({onClick}: props) => {
  return (
    <div className="card" onClick={onClick}>
      <img className="card-image" src={a} />
    </div>
  );
};

export default Card;
