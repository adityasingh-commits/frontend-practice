// MAKE A DISCOUNT CALCULATOR USING HOF

// function discountCal(discount){
//     return function (price){
//         return price - price * (discount/100);
//     };
// }

// let disc = discountCal(10);
// console.log(disc(200)); //180


// MAKE A COUNTER FUNCTION USING CLOSURE FN

// function counter(){
//     let count = 0;
//     return function(){
//         count++;
//         return count;
//     };
// }
// let c = counter(); // c will run the line 17 func
// console.log(c()); // 1 
// console.log(c()); // 2
// console.log(c()); // 3

// let d = counter(); // d will run the line 17 func and will have a separate count
// console.log(d()); // 1 
// console.log(c()); // 4 
// console.log(d()); // 2 


// CREATE A PURE FN TO TRANSFORM A VALUE

// function double(val){
//     return 2*val;
// }
// console.log(double(5));

//USE IIFE TO ISOLATE A VARIABLE

(function(){
    const password = "secret password"; //isolate variable
    console.log(password);
})();
console.log(password); //Uncaught ReferenceError: password is not defined