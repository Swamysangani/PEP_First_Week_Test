// console.log(a);
// console.log(b);
// var a = 10;
// let b = 20;
// function test() {
//   console.log(c);
//   var c = 30;
// }
// test();


// predicted outputs :
// 1) console.log(c) never runs 
// 2)function test() is never executed 

// explanation: 
// 1)for a : n javascript var declarations are hoisted , memory is allocated before execution so a exists but has no value
// 2)for b : let is hoisted but in TDZ so acessing b before declaration gives error 
// 3)for c : c exists but not initialized 


var a = 10;
let b = 20;
console.log(a);
console.log(b);
function test() {
  var c = 30;
  console.log(c);
}
test();
