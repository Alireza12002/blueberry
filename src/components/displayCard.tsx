import './DisplayCard.css'

interface props {
  onClose: () => void;
  card: {
    name:string;
    image:string;
  };
}
const DisplayCard = ({ onClose, card }: props) => {
  return (
    <div className="modal_backdrop">
      <div className="modal">
       <img src={card.image}/>

       <p>{card.name}</p>
       <button onClick={onClose}>فهمیدم</button>
      </div>
    </div>
  );
};

export default DisplayCard;
