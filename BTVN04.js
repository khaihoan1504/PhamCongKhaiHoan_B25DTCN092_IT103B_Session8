const players = [
  "Messi - Forward - 800",
  "Ronaldo - Forward - 850",
  "Neymar - Forward - 400",
  "De Bruyne - Midfielder - 100",
  "Kante - Midfielder - 20",
  "Van Dijk - Defender - 15",
  "Alisson - Goalkeeper - 1",
];

const getReversedNames = (players) => {
  const nameOnly = players.map((value) => {
    return value.split(" - ")[0];
  });
  const reversedNames = nameOnly.reverse();
  return reversedNames;
};
console.log(getReversedNames(players));
