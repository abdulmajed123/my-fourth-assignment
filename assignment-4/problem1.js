function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  fineCharge = (fare * 20) / 100;
  fine = fare + fineCharge + 30;
  return fine;
}
