import { useNavigate, useParams } from "react-router";
import {
  sides,
  zodiac_senario,
  zodiac_13,
  zodiac_11,
  zodiac_10,
  godfather_senario,
  godfather_12,
  godfather_10,
  godfather_9,
  jack_senario,
  jack_13,
  jack_11,
  jack_9,
} from "../components/roles";
import { useState, Fragment } from "react";
import "./pregame.css";


const pregame = () => {
  const navigate = useNavigate();
  const { senario } = useParams();

  // define the selected cards and what senario being played
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  let playingsenario: { id: number; name: string; image: string; side: string }[] = [];

  let quickchoose1 = [1];
  let quickchoose2 = [1];
  let quickchoose3 = [1];
  let quicknumber1 = 0;
  let quicknumber2 = 0;
  let quicknumber3 = 0;


  switch (senario) {
    case "zodiac":
      playingsenario = zodiac_senario;
      quickchoose1 = zodiac_10;
      quickchoose2 = zodiac_11;
      quickchoose3 = zodiac_13;
      quicknumber1 = 10;
      quicknumber2 = 11;
      quicknumber3 = 13;
      break;
    case "godfather":
      playingsenario = godfather_senario;
      quickchoose1 = godfather_9;
      quickchoose2 = godfather_10;
      quickchoose3 = godfather_12;
      quicknumber1 = 9;
      quicknumber2 = 10;
      quicknumber3 = 12;
      break;
    case "jack":
      playingsenario = jack_senario;
      quickchoose1 = jack_9;
      quickchoose2 = jack_11;
      quickchoose3 = jack_13;
      quicknumber1 = 9;
      quicknumber2 = 11;
      quicknumber3 = 13;
      break;

    default:
      return <h1>no senario with the given name</h1>;
  }

  const toggleCard = (id: number) => {
    {
      setSelectedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    }
  };

  const handleStart = () => {
    if (selectedIds.length === 0) {alert("حداقل ۱ نفر انتخاب کنید!");return;}

    const selectedCards = playingsenario.filter((role) => selectedIds.includes(role.id));
    navigate("/blueberry/game", {state: {cards: selectedCards, senario: senario,},});};

  return (
    <div className="pregame-container">
      <div className="quick-choose">
        <p className="quick-header">انتخاب سریع</p>
        <div className="quick-btn-container">
          <button
            className="quick-btn"
            onClick={() => setSelectedIds(quickchoose1)}
          >
            <p className="quick-text">نفره</p> {quicknumber1}
          </button>
          <button
            className="quick-btn"
            onClick={() => setSelectedIds(quickchoose2)}
          >
            <p className="quick-text">نفره</p> {quicknumber2}
          </button>
          <button
            className="quick-btn"
            onClick={() => setSelectedIds(quickchoose3)}
          >
            <p className="quick-text">نفره</p> {quicknumber3}
          </button>
        </div>
      </div>
      {sides.map((side) => (
        <Fragment key={side.key}>
          <h2 className={`${side.key}`}>{side.title}</h2>
          <section className="pregame-section">
            {playingsenario
              .filter((role) => role.side === side.key)
              .map((role) => {
                const isSelected = selectedIds.includes(role.id);
                return (
                  <div key={role.id} className="pregame-card-container">
                    <div
                      className={`selection-box ${isSelected ? "selected" : ""}`}
                      onClick={() => toggleCard(role.id)}
                    >
                      {isSelected && "✓"}
                    </div>
                    <img
                      src={role.image}
                      alt={role.name}
                      className="pregame-card-img"
                    />
                    <p className="pregame-card-text">{role.name}</p>
                  </div>
                );
              })}
          </section>
        </Fragment>
      ))}
      <div className="start-container">
        <div className="counter">{selectedIds.length} :افراد انتخاب شده</div>
        <button className="start-btn" onClick={handleStart}>
          شروع
        </button>
      </div>
    </div>
  );
};

export default pregame;
