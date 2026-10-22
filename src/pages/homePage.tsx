import "./HomePage.css";
import { useNavigate } from "react-router";
const HomePage = () => {
const navigate = useNavigate()
  const handleClick = () => {
    navigate('/pre-game/zodiac') //fixed senario for now must change later
  }

  return (
    <div className="container">
      <p className="text">
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
        از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای
        متنوع با هدف بهبود ابزارهای کاربردی می باشد کتابهای زیادی در شصت و سه
        درصد گذشته حال و آینده
      </p>
      <button className="btn" onClick={handleClick}>شروع بازی</button>
    </div>
  );
};

export default HomePage;
