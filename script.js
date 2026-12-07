const ButtonRollDice = document.getElementById('button');

const htmlCount = document.getElementsByClassName('count');
const diceImage = document.getElementsByClassName("dice image");

const DrieGelijke = document.getElementById('Drie gelijke');
const VierGelijke = document.getElementById('Vier gelijke');
const FullHouse = document.getElementById('Full House');
const KleineStraat = document.getElementById('Kleine straat');
const GroteStraat = document.getElementById('Grote straat');
const Yahtzee = document.getElementById('Yahtzee');
const Kans = document.getElementById('Kans');
const TotaalAantalPunten = document.getElementById('Totaal aantal punten');
const TotaalVanDeBovensteHelft = document.getElementById('Totaal van de bovenste helft');
const TotaalVanDeOndersteHelft = document.getElementById('Totaal van de onderste helft');
const TotaalGeneraal = document.getElementById('Totaal Generaal');


let worpsArray = [];
let count = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
let totalPointsPart1;
let totalPointsPart2;
let totalPoints;

function rollDice() {

  //// Reset after every dice roll.
  worpsArray = [];
  count = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  totalPointsPart1 = 0;
  totalPointsPart2 = 0;
  totalPoints = 0;

  for (let i = 0; i < htmlCount.length; i++) {
    htmlCount[i].innerHTML = 0;
  }
  //// Reset after every dice roll.

  for (let i = 0; i <= 4; i++) {  // Generate 5 random dice faces.
    const worp = Math.floor(Math.random() * 6) + 1;

    worpsArray.push(worp);  // save them in array.

    diceImage[i].src = worpsArray[i] + ".jpg"; // update the dices images.

    count[worp] = count[worp] + 1; // Calculate the number of duplicate faces.

    htmlCount[worp - 1].innerHTML = count[worp] * worp; // Update point of table 1
  }

  console.log(worpsArray);
  console.table(count);

  TotaalAantalPunten.innerHTML = calculateTotalPointsPart_1();
  TotaalVanDeBovensteHelft.innerHTML = calculateTotalPointsPart_1();
  DrieGelijke.innerHTML = (xOfAKind(3) || xOfAKind(4) || xOfAKind(5)) ? calculateTotalPointsPart_1() : 0;
  VierGelijke.innerHTML = (xOfAKind(4) || xOfAKind(5)) ? calculateTotalPointsPart_1() : 0;
  FullHouse.innerHTML = (xOfAKind(3) && xOfAKind(2)) ? 25 : 0;
  Yahtzee.innerHTML = xOfAKind(5) ? 50 : 0;
  Kans.innerHTML = calculateTotalPointsPart_1();
  KleineStraat.innerHTML = checkStraat(4) ? 30 : 0;
  GroteStraat.innerHTML = checkStraat(5) ? 40 : 0;
  TotaalVanDeOndersteHelft.innerHTML = calculateTotalPointsPart_2();
  TotaalGeneraal.innerHTML = calculateTotalPointsGeneral();
}

function calculateTotalPointsPart_1() {
  return totalPointsPart1 = worpsArray.reduce((total, num) => total + num, 0);
}

function xOfAKind(numberToCheck) {
  return Object.values(count).includes(numberToCheck);
}

function checkStraat(lengthToCheck) {
  let consecutive = 0;

  for (let i = 1; i <= 6; i++) {
    if (worpsArray.includes(i)) { consecutive++; } else { consecutive = 0; }
    if (consecutive === lengthToCheck) { return true; }
  }
}

function calculateTotalPointsPart_2() {
  return totalPointsPart2 = Number(DrieGelijke.innerHTML) + Number(VierGelijke.innerHTML) + Number(FullHouse.innerHTML) + Number(Yahtzee.innerHTML) + Number(Kans.innerHTML) + Number(KleineStraat.innerHTML) + Number(GroteStraat.innerHTML);
}

function calculateTotalPointsGeneral() {
  return totalPoints = totalPointsPart1 + totalPointsPart2;
}

ButtonRollDice.addEventListener("click", rollDice);
