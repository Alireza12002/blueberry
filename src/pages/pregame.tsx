import { useParams } from "react-router";
import { sides, zodiac_senario } from "../components/roles";
import { useState } from "react";
import './pregame.css'

const pregame = () => {
  const { senario } = useParams();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  let roles: { id: number; name: string; image: string; side: string }[] = [];

  switch (senario) {
    case "zodiac":
      roles = zodiac_senario;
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

  return (
    <div>
      {sides.map((side) => (
        <section key={side.key}>
          <h2>{side.key}</h2>
          {roles
            .filter((role) => role.side === side.key)
            .map((role) => {
              const isSelected = selectedIds.includes(role.id);
              return (
                <div key={role.name}>
                  <div
                    className={`selection-box ${isSelected ? "selected" : ""}`}
                    onClick={() => toggleCard(role.id)}
                  >
                    {isSelected && "✓"}
                  </div>
                  <img src={role.image} alt={role.name} />
                  <p>{role.name}</p>
                </div>
              );
            })}
        </section>
      ))}
    </div>
  );
};

export default pregame;

//  {roles.map((role) => (
//         <div>
//           <p>مافیا</p>
//           {role.side === "mafia" && (
//             <div>
//               <img src={role.image} />
//               <p>{role.name}</p>
//             </div>
//           )}
//           <p>شهر</p>
//           {role.side === "city" && (
//             <div>
//               <img src={role.image} />
//               <p>{role.name}</p>
//             </div>
//           )}
//           <p>مستقل</p>
//           {role.side === "independent" && (
//             <div>
//               <img src={role.image} />
//               <p>{role.name}</p>
//             </div>
//           )}
//         </div>
//       ))}
