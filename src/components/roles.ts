import alcopon from "../assets/alcopon.png";
import bomber from "../assets/bomber.png";
import magician from "../assets/magician.png";
import guard from "../assets/guard.png";
import ocean from "../assets/ocean.png";
import gunner from "../assets/gunner.png";
import pro from "../assets/pro.png";
import detective from "../assets/detective.png";
import doctor from "../assets/doctor.png";
import citizen from "../assets/citizen.png";
import zodiac from "../assets/zodiac.png";

const sides = [
  { key: "mafia", title: "مافیا" },
  { key: "city", title: "شهر" },
  { key: "independent", title: "مستقل" },
]

const zodiac_senario = [
    {id:1, name: "آل کاپون", image: alcopon , side:"mafia"},
    {id:2, name: "بمب‌گذار", image: bomber , side:"mafia"},
    {id:3, name: "زودیاک", image: zodiac , side:"independent"},
    {id:4, name: "جادوگر", image: magician , side:"mafia"},
    {id:5, name: "محافظ", image: guard , side:"city"},
    {id:6, name: "اوشن", image: ocean , side:"city"},
    {id:7, name: "تفنگدار", image: gunner , side:"city"},
    {id:8, name: "تفنگدار حرفه‌ای", image: pro , side:"city"},
    {id:9, name: "کارآگاه", image: detective , side:"city"},
    {id:10, name: "دکتر", image: doctor , side:"city"},
    {id:11, name: "شهروند", image: citizen , side:"city"},
  ];



export { sides, zodiac_senario };