const players = [
  "Messi - Forward - 30 - 10",
  "Ronaldo - Forward - 35 - 5",
  "Neymar - Forward - 20 - 18",
  "De Bruyne - Midfielder - 10 - 23",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1",
];

const reportTopPerformers = (minPerformance, players) => {
  let totalPerformance = 0;

  players
    .map((value) => {
      const part = value.split(" - ");
      const name = part[0];
      const performance = Number(part[2]) + Number(part[3]);
      return `${name}: ${performance}`;
    })

    .filter((value) => {
      const performance = Number(value.split(": ")[1]);
      return performance >= minPerformance;
    })

    .forEach((value) => {
      console.log(value);
      const performance = Number(value.split(": ")[1]);
      totalPerformance += performance;
    });
  console.log(`Tong hieu suat: ${totalPerformance}`);
  return totalPerformance;
};

reportTopPerformers(30, players);
