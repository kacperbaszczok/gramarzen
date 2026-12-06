let wylosowanaLiczba = Math.floor(Math.random() * 100) + 1;
let liczbaProb = 0;

function sprawdzLiczbe(strzal) {
  liczbaProb++;

  if (strzal === wylosowanaLiczba) {
    return `Trafione w ${liczbaProb}. próbie!`;
  }

  if (strzal < wylosowanaLiczba) {
    return "Za mało, spróbuj większej liczby.";
  }

  return "Za dużo, spróbuj mniejszej liczby.";
}

function resetujGre() {
  wylosowanaLiczba = Math.floor(Math.random() * 100) + 1;
  liczbaProb = 0;
}