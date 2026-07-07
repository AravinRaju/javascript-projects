let area;//declare
area = 6;//initialise 
console.log(area)
area = 7; //re initialise 
area = area - 1;
console.log(area);
area = area - 1;
console.log(area);
const PI = 3.14159; // constants are fully uppercase 
const a = 3.1;
area -=6; // shortform 
console.log(area);
myNameIsAravin = 7;// concntiate
console.log("hello\nworld") // u need to use \ not /
console.log("She says 'hi' \n he says \"bye\" \n my dogs name is \"clifford\" \n when do we use \\ backlash \n a new chracter is written as \" \\n. \" ")
let message = 23; 
message = message + "4"
message = message + 5;
console.log(message) // RMB HOW TO DO THIS 
let num1 = "100"
console.log(typeof num1)// tells u either if its a string ir a number 
let adminNum = parseInt("123456.42abc") // parseInt not parseint , case sesnsitive 
let salary = parseFloat("1234.5kion")
console.log(adminNum )
console.log( salary)
function printMe() {
    console.log("My name is Aravin");
}
function printYou() {
  console.log("your name is not Aravin")  
}
printMe() //FUNCTIONS
printYou()
function latinas(boy){
  return boy;
}
console.log(latinas("hmde"))
//NO RETURN NOTHING PRINTED , here , n1 is local , only wihtin the variable , 
function lol() {
  console.log("hello world");
}
function lol() {
  console.log("hello world");
}
lol();
function runsomething(fn){
  console.log(fn + " is so fun")
}
runsomething("lhkigv")

function areaOfSquare(length){
  return length*length
}
console.log(areaOfSquare(4))
Math.floor(Math.random() * (56-34)) + 34