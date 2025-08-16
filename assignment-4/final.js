function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  fineCharge = (fare * 20) / 100;
  fine = fare + fineCharge + 30;
  return fine;
}

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  let str1 = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      str1 = str1 + str[i];
    }
  }
  let result = str1.toUpperCase();
  return result;
}

function bestTeam(player1, player2) {
  if (
    typeof player1 !== "object" ||
    player1 === null ||
    Array.isArray(player1) ||
    typeof player2 !== "object" ||
    player2 === null ||
    Array.isArray(player2)
  ) {
    return "Invalid";
  }
  const team1 = player1.foul + player1.cardY + player1.cardR;
  const team2 = player2.foul + player2.cardY + player2.cardR;
  if (team1 == team2) {
    return "Tie";
  }
  if (team1 > team2) {
    return player2.name;
  } else {
    return player1.name;
  }
}

function isSame(arr1, arr2) {
  if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
    return "Ivalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

function resultReport(marks) {
  if (Array.isArray(marks) !== true) {
    return "Invalid";
  }
  if (marks.length === 0) {
    return {
      finalScore: 0,
      pass: 0,
      fail: 0,
    };
  }

  let sum = 0;
  for (const mark of marks) {
    sum = sum + mark;
  }
  finalScore = Math.round(sum / marks.length);

  let pass = 0;
  for (const mark of marks) {
    if (mark >= 40) {
      pass++;
    }
  }
  let fail = 0;
  for (const mark of marks) {
    if (mark < 40) {
      fail++;
    }
  }

  const result = {
    finalScore: finalScore,
    pass: pass,
    fail: fail,
  };
  return result;
}
