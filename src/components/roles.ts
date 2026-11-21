import alcopon from "../assets/zodiac/alcopon.png";
import bomber from "../assets/zodiac/bomber.png";
import magician from "../assets/zodiac/magician.png";
import guard from "../assets/zodiac/guard.png";
import ocean from "../assets/zodiac/ocean.png";
import gunner from "../assets/zodiac/gunner.png";
import pro from "../assets/zodiac/pro.png";
import detective from "../assets/zodiac/detective.png";
import doctor from "../assets/zodiac/doctor.png";
import citizen from "../assets/zodiac/citizen.png";
import zodiac from "../assets/zodiac/zodiac.png";

import cane from "../assets/godfhater/cane.jpg"
import citizen2 from "../assets/godfhater/citizen.png"
import constantin from "../assets/godfhater/constantine.jpg"
import godfather from "../assets/godfhater/godfather.jpg"
import leon from "../assets/godfhater/leon.jpg"
import matador from "../assets/godfhater/matador.jpg"
import nosterdamus from "../assets/godfhater/nosterdamus.jpg"
import saul from "../assets/godfhater/saul.jpg"
import watson from "../assets/godfhater/watson.jpg"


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
    {id:8, name: "حرفه‌ای", image: pro , side:"city"},
    {id:9, name: "کارآگاه", image: detective , side:"city"},
    {id:10, name: "دکتر", image: doctor , side:"city"},
    {id:11, name: "شهروند", image: citizen , side:"city"},
    {id:12, name: "شهروند", image: citizen , side:"city"},
    {id:13, name: "شهروند", image: citizen , side:"city"},
  ];


const godfather_senario = [
  {id:1, name:"پدرخوانده", image:godfather, side:"mafia"},
  {id:2, name:"ساول گودمن", image:saul, side:"mafia"},
  {id:3, name:"ماتادور", image:matador, side:"mafia"},
  {id:4, name:"کنستانتین", image:constantin, side:"city"},
  {id:5, name:"دکتر واتسون", image:watson, side:"city"},
  {id:6, name:"لئون حرفه ای", image:leon, side:"city"},
  {id:7, name:"همشهری کین", image:cane, side:"city"},
  {id:8, name:"شهروند", image:citizen2, side:"city"},
  {id:9, name:"شهروند", image:citizen2, side:"city"},
  {id:10, name:"شهروند", image:citizen2, side:"city"},
  {id:11, name:"شهروند", image:citizen2, side:"city"},
  {id:12, name:"نوستراداموس", image:nosterdamus, side:"independent"},
];

const zodiac_13 = [1,2,3,4,5,6,7,8,9,10,11,12,13]
const zodiac_11 = [1,2,3,4,5,6,7,8,9,10,11]
const zodiac_10 = [1,2,3,4,5,6,7,8,9,10]

const godfather_12 = [1,2,3,4,5,6,7,8,9,10,11,12]
const godfather_10 = [1,2,3,4,5,6,7,8,9,10]
const godfather_9 = [1,2,3,4,5,6,7,8,9]

export { sides, zodiac_senario, zodiac_13, zodiac_11, zodiac_10, godfather_senario, godfather_12, godfather_10, godfather_9 };