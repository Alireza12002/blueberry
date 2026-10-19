

import { createPortal } from "react-dom";
import "./DisplayCard.css";

interface Props {
  onClose: () => void;
  card: {
    name: string;
    image: string;
  };
}

const DisplayCard = ({ onClose, card }: Props) => {
  return createPortal(
    <div className="modal-backdrop">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={card.name}
      >
        <img src={card.image} alt={card.name} />
        <p>{card.name}</p>
        <button onClick={onClose}>فهمیدم</button>
      </div>
    </div>,
    document.body
  );
};

export default DisplayCard;
