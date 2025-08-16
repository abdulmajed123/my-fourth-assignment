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
