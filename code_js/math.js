function round(a,b){
return (Math.floor(Math.random() * (b - a + 1)) + a);
}
let x = round(1,10)
let y = round(1,5)
console.log(x , y)
if (x == y){
  console.log("Jovan is a sigma ")
}