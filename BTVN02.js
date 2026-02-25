const playerNames = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson",
];

const getUpperNames = (playerNames) => {
  const newArr = playerNames.map((value) => value.toUpperCase());
  return newArr;
};

console.log(getUpperNames(playerNames));
