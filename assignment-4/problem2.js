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
