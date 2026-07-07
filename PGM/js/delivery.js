let isNewUser = true;
let isApp = true;
let amountSpent = 20;

if ((isNewUser && isApp) || (isApp && amountSpent >= 40 )) {
  console.log("You get free delivery")
}
else{
  console.log("Your delivery fee is $5")
}

