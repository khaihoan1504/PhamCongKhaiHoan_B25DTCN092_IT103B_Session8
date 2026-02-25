const squads = [
  ["Nguyen Van A", 10, "FW"],

  ["Tran Van B", 5, "MF"],

  ["Le Van C", 2, "DF"],

  ["Pham Van D", 12, "FW"],

  ["Hoang Van E", 0, "GK"],

  ["Dang Van F", 7, "MF"],
];

// Yeu cau 1: In ra danh sach cau thu theo dinh dang: ["Nguyen Van A (FW): 10 ban thang"]

const viewListSquat = (squads) => {
  const newSquads = squads.map((element) => {
    //Destructuring
    // const [name, goals, position] = element;
    // console.log("name-goals-position", name, goals, position);

    console.log("name: ", element[0]);
    console.log("goals: ", element[1]);
    console.log("position: ", element[2]);
    return `${element[0]} (${element[2]}): ${element[1]} ban thang`;
  });

  return newSquads;
};

console.log("Danh sach cau thu: ", viewListSquat(squads));

// Yeu cau 2: Tim kiem cau thu (su dung find)
const findPlayer = (squads, name) => {
  const resultSearch = squads.find((element) => {
    const playerName = element[0];

    if (playerName.toUpperCase() === name.toUpperCase()) {
      return `${element[0]} (${element[2]}): ${element[1]} ban thang`;
    }
  });
  return resultSearch;
};

if (findPlayer(squads, "nguyen van a")) {
  console.log("Ket qua tim kiem: ", findPlayer(squads, "nguyen van a"));
} else {
  console.log("Khong tim thay cau thu nay!");
}

// Yeu cau 3: Loc cau thu theo vi tri (Sd filter)
const filterPosition = (squads, position) => {
  if (
    position !== "FW" &&
    position !== "MF" &&
    position !== "DF" &&
    position !== "GK"
  ) {
    console.log("Vi tri khong hop le");
    return;
  } else {
    return squads.filter((element) => {
      const positionName = element[2];

      return positionName.toUpperCase() === position.toUpperCase();
    });
  }
};

console.log(filterPosition(squads, "FW"));
// Yeu cau 4: Thong ke tong ban thang (su dung reduce)
const totalGoals = (squads) => {
  squads.reduce((previousValue, currentValue) => {
    const goalOfPlayer = currentValue[1];
    return previousValue + goalOfPlayer;
  }, 0);
};

console.log("Tong so ban thang cua doi la: ", totalGoals(squads));

// Yeu cau 5: Kiem tra hieu suat (su dung some hoac every)

const checkPlayer = (squads) => {
  squads.some((element) => {
    const goalOfPlayer = element[1];

    return goalOfPlayer === 0;
  });
};
