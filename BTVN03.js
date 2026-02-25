const player = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];

const filterPlayerByPosition = (position, player) => {
  return player.filter((value) => {
    return value.includes(position);
  });
};

console.log(filterPlayerByPosition("Forward", player));
