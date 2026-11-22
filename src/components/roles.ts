import z_alcopon from "../assets/zodiac/alcopon.png";
import z_bomber from "../assets/zodiac/bomber.png";
import z_magician from "../assets/zodiac/magician.png";
import z_guard from "../assets/zodiac/guard.png";
import z_ocean from "../assets/zodiac/ocean.png";
import z_gunner from "../assets/zodiac/gunner.png";
import z_pro from "../assets/zodiac/pro.png";
import z_detective from "../assets/zodiac/detective.png";
import z_doctor from "../assets/zodiac/doctor.png";
import z_citizen from "../assets/zodiac/citizen.png";
import z_zodiac from "../assets/zodiac/zodiac.png";

import g_cane from "../assets/godfhater/cane.jpg"
import g_citizen2 from "../assets/godfhater/citizen.png"
import g_constantin from "../assets/godfhater/constantine.jpg"
import g_godfather from "../assets/godfhater/godfather.jpg"
import g_leon from "../assets/godfhater/leon.jpg"
import g_matador from "../assets/godfhater/matador.jpg"
import g_nosterdamus from "../assets/godfhater/nosterdamus.jpg"
import g_saul from "../assets/godfhater/saul.jpg"
import g_watson from "../assets/godfhater/watson.jpg"

import j_cane from "../assets/jack/cane.jpg"
import j_citizen from "../assets/jack/citizen.png"
import j_constantin from "../assets/jack/citizen.png"
import j_godfather from "../assets/jack/citizen.png"
import j_jack from "../assets/jack/citizen.png"
import j_leon from "../assets/jack/citizen.png"
import j_matador from "../assets/jack/citizen.png"
import j_saul from "../assets/jack/citizen.png"
import j_watson from "../assets/jack/citizen.png"

const sides = [
  { key: "mafia", title: "مافیا" },
  { key: "city", title: "شهر" },
  { key: "independent", title: "مستقل" },
]

const zodiac_senario = [
    {id:1, name: "آل کاپون", image: z_alcopon , side:"mafia"},
    {id:2, name: "بمب‌گذار", image: z_bomber , side:"mafia"},
    {id:3, name: "زودیاک", image: z_zodiac , side:"independent"},
    {id:4, name: "جادوگر", image: z_magician , side:"mafia"},
    {id:5, name: "محافظ", image: z_guard , side:"city"},
    {id:6, name: "اوشن", image: z_ocean , side:"city"},
    {id:7, name: "تفنگدار", image: z_gunner , side:"city"},
    {id:8, name: "حرفه‌ای", image: z_pro , side:"city"},
    {id:9, name: "کارآگاه", image: z_detective , side:"city"},
    {id:10, name: "دکتر", image: z_doctor , side:"city"},
    {id:11, name: "شهروند", image: z_citizen , side:"city"},
    {id:12, name: "شهروند", image: z_citizen , side:"city"},
    {id:13, name: "شهروند", image: z_citizen , side:"city"},
  ];

const zodiac_13 = [1,2,3,4,5,6,7,8,9,10,11,12,13]
const zodiac_11 = [1,2,3,4,5,6,7,8,9,10,11]
const zodiac_10 = [1,2,3,4,5,6,7,8,9,10]

const godfather_senario = [
  {id:1, name:"پدرخوانده", image: g_godfather, side:"mafia"},
  {id:2, name:"ساول گودمن", image: g_saul, side:"mafia"},
  {id:3, name:"ماتادور", image: g_matador, side:"mafia"},
  {id:4, name:"نوستراداموس", image: g_nosterdamus, side:"independent"},
  {id:5, name:"کنستانتین", image: g_constantin, side:"city"},
  {id:6, name:"دکتر واتسون", image: g_watson, side:"city"},
  {id:7, name:"لئون حرفه ای", image: g_leon, side:"city"},
  {id:8, name:"همشهری کین", image: g_cane, side:"city"},
  {id:9, name:"شهروند", image: g_citizen2, side:"city"},
  {id:10, name:"شهروند", image: g_citizen2, side:"city"},
  {id:11, name:"شهروند", image: g_citizen2, side:"city"},
  {id:12, name:"شهروند", image: g_citizen2, side:"city"},
];

const godfather_12 = [1,2,3,4,5,6,7,8,9,10,11,12]
const godfather_10 = [1,2,3,4,5,6,7,8,9,10]
const godfather_9 = [1,2,3,4,5,6,7,8,9]

const jack_senario = [
  {id:1, name:"پدرخوانده", image: j_godfather, side:"mafia"},
  {id:2, name:"ساول گودمن", image: j_saul, side:"mafia"},
  {id:3, name:"ماتادور", image: j_matador, side:"mafia"},
  {id:4, name:"جک گنجشکه", image: j_jack, side:"independent"},
  {id:5, name:"کنستانتین", image: j_constantin, side:"city"},
  {id:6, name:"دکتر واتسون", image: j_watson, side:"city"},
  {id:7, name:"لئون حرفه ای", image: j_leon, side:"city"},
  {id:8, name:"همشهری کین", image: j_cane, side:"city"},
  {id:9, name:"شهروند", image: j_citizen, side:"city"},
  {id:10, name:"شهروند", image: j_citizen, side:"city"},
  {id:11, name:"شهروند", image: j_citizen, side:"city"},
  {id:12, name:"شهروند", image: j_citizen, side:"city"},
  {id:13, name:"شهروند", image: j_citizen, side:"city"},
];

const jack_9 = [1,2,3,4,5,6,7,8,9,10,11,12,13]
const jack_11 = [1,2,3,4,5,6,7,8,9,10,11]
const jack_13 = [1,2,3,4,5,6,7,8,9,10]

export { sides, zodiac_senario, zodiac_13, zodiac_11, zodiac_10, godfather_senario, godfather_12, godfather_10, godfather_9, jack_senario, jack_9, jack_11, jack_13 };