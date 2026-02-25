const player = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];

const displayPlayer = (player) => {
  player.forEach((value) => {
    console.log(value);
  });
};

displayPlayer(player);
