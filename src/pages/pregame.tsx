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
} from "../components/roles";
import { useState, Fragment } from "react";
import "./pregame.css";

const pregame = () => {
  const navigate = useNavigate();
  const { senario } = useParams();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  let roles: { id: number; name: string; image: string; side: string }[] = [];

  switch (senario) {
    case "zodiac":
      roles = zodiac_senario;
      break;
    case "godfather":
      roles = godfather_senario;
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
    if (selectedIds.length === 0) {
      alert("حداقل ۱ نفر انتخاب کنید!");
      return;
    }

    const selectedCards = roles.filter((role) => selectedIds.includes(role.id));

    navigate("/game", {
      state: {
        cards: selectedCards,
        senario: senario,
      },
    });
  };
  return (
    <div className="pregame-container">
      <div className="quick-choose">
        <p className="quick-header">انتخاب سریع</p>
        <div className="quick-btn-container">
          <button
            className="quick-btn"
            onClick={() => setSelectedIds(zodiac_10)}
          >
            <p className="quick-text">نفره</p> 10
          </button>
          <button
            className="quick-btn"
            onClick={() => setSelectedIds(zodiac_11)}
          >
            <p className="quick-text">نفره</p> 11
          </button>
          <button
            className="quick-btn"
            onClick={() => setSelectedIds(zodiac_13)}
          >
            <p className="quick-text">نفره</p> 13
          </button>
        </div>
      </div>
      {sides.map((side) => (
        <Fragment key={side.key}>
          <h2 className={`${side.key}`}>{side.title}</h2>
          <section className="pregame-section">
            {roles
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
