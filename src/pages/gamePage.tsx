import Card from "../components/Card";
import "./GamePage.css";
const GamePage = () => {
  return (
    <div className="container-game">
      <div className="card-container">
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>
      </div>
      <div className="btn-container"> <button className="btn-game">پخش مجدد</button></div>
    </div>
  );
};

export default GamePage;
