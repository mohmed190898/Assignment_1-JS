// 1
// console.log(Number("123")+7);
// 2
// let given=0;
// console.log(given);
// if(!given){
//     console.log("Invalid");
// }
// else
//     {console.log("valid")}
// 3
// for(let i =1; i<11; i++){
//     if(i%2==0)
//     continue;
//     else console.log(i);
// }
// 4
// let array = [8,1,2,3,4,5,6];
// let newArray= array.filter(element => {
//     console.log(element);
//     if(element%2==0)
//     return element;
// })
// console.log(newArray);
// 5
// let array1=[1,2,3];
// let array2=[4,5,6];
// let mergedArray=[...array1,...array2];
// console.log(mergedArray);
// 6
// let day=8;
// let result='';
// switch(day){
//     case 1:
//     result= 'sunday';
//     break; 
//     case 2:
//     result= 'monday';
//     break; 
//     case 3:
//     result= 'thuesday';
//     break; 
//     case 4:
//     result= 'wednesday';
//     break; 
//     case 5:
//     result= 'thursday';
//     break; 
//     case 6:
//     result= 'friday';
//     break; 
//     case 7:
//     result= 'saturday';
//     break; 
//     default:
//     result= 'not a day';
//     break;
// }
// console.log(result)
// 7
// let arr = ["a", "ab", "abc"];
// arr.map((element, index) => {
//     console.log(element.length);
// })
// 8


//8
// const division = num =>{
//     if(num % 3 ==0 && num % 5 ==0)
//     {console.log("Divisible by both")}
//     else
//     console.log("not divi")
// }
// division(16);

//9
// const square = num =>{
//     num*=num;
//     console.log(num);
// }
// square(5);

//10
// const person = {name: 'John', age: 25}
// function destruct (par1){
//     const {name , age} = person;
//     console.log(name);
//     console.log(age);
//     console.log(name +" is " + age+" years old");
// }
// destruct(person);

//11
// function multipleSum(...numbers){
//     const sum= numbers.reduce(
//         (Accomulaor,currentValueInArray,index) => {
//         console.log("iteration "+ (index+1) ,  " --  current Value in array = "+currentValueInArray);
//         return Accomulaor+currentValueInArray;
//     });
//     console.log("Total Sum = "+sum);
// }
// multipleSum(1,2,3,4,7,8);

//12
// const myPromise = new Promise((resolve , reject)=>{
//     setTimeout(()=>{
//         if(true){
//         resolve("Success");
//     }
//     else{reject("Error")}
//     },3000)
// })
// myPromise.then((message)=>{console.log(message)})
// .catch((message)=>{console.log(message)});

//13
// function multipleSum(...numbers){
//     const max= numbers.reduce(
//         (max,currentValueInArray,index) => {
//             console.log(max , currentValueInArray)
//         return max>currentValueInArray ? max=max:max=currentValueInArray;
//     });
//     console.log("Maximum = "+max);
// }
// multipleSum(1,2,33,4,13);

//14
// let user ={name: "John", age: 30}
// function keysObject(object){
//     const keys=Object.keys(object);
//     const values=Object.values(object);
//     console.log(keys , values)
// }
// keysObject({name: "John", age: 30});

//15
// function splitStrings(str){
//     const result = str.split(" ");
//     console.log(result)
// }
// splitStrings("The quick brown fox");


// PART 2
/*
1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
forEach is an array method that executes a callback function for each element. It cannot be stopped early using break or continue, and it does not work directly with async/await.
for...of is a loop that iterates over iterable objects (such as arrays, strings, and maps). It supports break, continue, and works well with async/await.
2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope before execution.
Variables declared with var are hoisted and initialized with undefined.
Variables declared with let and const are hoisted but remain in the Temporal Dead Zone (TDZ) until they are initialized.
3. What are the main differences between == and ===? (0.5 Grade)
== compares values without type 
=== compares values and types 
ex 
5 == "5";   // true
5 === "5";  // false 
4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
The try-catch statement is used to handle errors without stopping the program.

Code that may throw an error is placed inside the try block.
If an error occurs, execution moves to the catch block.
5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
Type Conversion : The programmer intentionally changes one data type into another using functions like Number(), String(), or Boolean().
Type Coercion : JavaScript automatically converts data types during operations.
*/