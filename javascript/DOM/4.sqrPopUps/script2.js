var btn = document.querySelector('button')
var main = document.querySelector('main')

const apsabd = [
  "BC",
  "BSDK",
  "BKL",
  "Chutiya",
  "Chomu",
  "Gandu",
  "Bhosdike",
  "Laude",
  "Harami",
  "Kamina",
  "Bakchod",
  "Behen ke laude",
  "Ullu ka patha",
  "Suar",
  "Nalayak",
  "Randwa",
  "Gandu sala",
  "Lund ke baal",
  "Bhosdike",
  "Behen ke lode",
  "Macchar ki jhaant",
  "Gandu",
  "Tatti ke saudagar",
  "Behenchod",
  "Chutiya",
  "Laude",
  "Bakchod",
  "Harami"
];

btn.addEventListener('click', function(){
    var h1 = document.createElement('h1')

    var a = Math.floor(Math.random()*apsabd.length);

    h1.innerHTML=apsabd[a]
    

    h1.style.position='absolute'  //ek ke upar ek overlap karega
    var x = Math.random()*90; // 100 hoga toh screen ke bahar nikal jayega
    var y = Math.random()*90;
    var r = Math.random()*360;
    var s = Math.random()*3;
    h1.style.top = y+'%'
    h1.style.left = x+'%'
    h1.style.rotate = r+'deg'
    h1.style.scale = 's'

    main.appendChild(h1)
})