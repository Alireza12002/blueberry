interface props {
  onClose: () => void;
  card: string;
}
const DisplayCard = ({ onClose, card }: props) => {
  return (
    <div> {card}
      <div>
       
      </div>
    </div>
  );
};

export default DisplayCard;
