import { createPortal } from "react-dom";
import "./DisplayCard.css";
import { type cardType } from "./types";
interface Props {
  onClose: () => void;
  card: cardType;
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

        <p className="txt-displayCard">{card.name}</p>

        <button className="btn-displayCard" onClick={onClose}>
          فهمیدم
        </button>
      </div>
    </div>,
    document.body,
  );
};

export default DisplayCard;
