//1
/*
function number(m,n){
  if(m>n) {return m}
  else if (n>m){return n}
  else{return 0}
}console.log(number(9,7))

*/

//2
/*
function table(x,y){
  return x+y
}console.log(table(3,7))
*/

//3 
/*
function me(){
  console.log('tika' , 'bitsadze')
}me()
*/

//4
/*
function me(firstname,lastname){
  return firstname + " " + lastname
}console.log(me('tika' , 'bitsadze'))
*/

//5
//for. ციკლით
/*
function tree(n){
  let mult=1
  for(let i=1;i<n;i++){
  mult*=i}return mult
}console.log(tree(4))
*/
//while ციკლით
/*
function tree(n){
  let mult=1
  let i=1
  while(i<n){
    mult*=i
    i++

  }return mult
}console.log(tree(4))
*/

//6 ,7,8

let student = {
  firstName: "tika",
  lastName: "bitsadze",
  age: 22,
  scores: [4,7,5,3,2],
   fullName: function(){
    return this.firstName+' '+ this.lastName
  }}
  console.log(student.fullName())
  
function newfunction(scores) {
  let sum = 0;
  for (i = 0; i < student.scores.length; i++) {
    sum += scores[i];
  }
  return sum;
}
console.log(newfunction(student.scores))
console.log(student.firstName , student.age)