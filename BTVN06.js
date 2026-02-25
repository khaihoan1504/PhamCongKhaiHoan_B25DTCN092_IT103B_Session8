const players = [
  "Messi - Forward - 30 - 10 - 34",
  "Ronaldo - Forward - 35 - 5 - 32",
  "Neymar - Forward - 8 - 30 - 38",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Van Dijk - Defender - 5 - 3 - 33",
];

const reportByPosition = (players) => {
  const position = ["Forward", "Midfielder", "Defender", "Goalkeeper"];
  let teamTotalGoals = 0;

  console.log("BAO CAO HIEU SUAT THEO VI TRI");
  position.forEach((pos) => {
    const group = players.filter((p) => p.includes(pos));

    if (group.length > 0) {
      let totalGoals = 0;
      let totalAssists = 0;
      let totalMatches = 0;

      group.forEach((p) => {
        const part = p.split(" - ");
        totalGoals += Number(part[2]);
        totalAssists += Number(part[3]);
        totalMatches += Number(part[4]);
      });

      const avgPerformance = (totalGoals + totalAssists) / totalMatches;

      teamTotalGoals += totalGoals;

      console.log(`
        ${pos}
        - So cau thu: ${group.length}
        - Tong ban thang: ${totalGoals}
        - Tong kien tao: ${totalAssists}
        - Tong so tran: ${totalMatches}
        - Trung binh hieu suat/tran: ${avgPerformance}
        `);
    }
  });
  console.log("----------------------------");
  console.log(`Tong ban thang toan doi: ${teamTotalGoals}`);
};

reportByPosition(players);
