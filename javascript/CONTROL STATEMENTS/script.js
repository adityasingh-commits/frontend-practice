// Q7} ask USER'S AGE 

// let age = prompt("apni age bata be bhadwe");

// if(age===null){
//     console.error("teri maa ki cancel kahe ko dabaya re");

// } else{
//     if(age.trim() === ""){
//         console.error("kuch toh likh laude...");
//     } else {
//         age = Number(age);
//         if (isNaN(age)){
//             console.error("sahi se age bata de lodu..");
//         } else {
//             console.log(`kya re ${age} saal ke tatte..`);
//         }
//     }
// }




// Q8} PRINT MULTIPLICATION TABLE OF N

// let n = +prompt("Enter the number");
// for(let i =1 ; i<11 ; i++){
//     console.log(` ${n} x ${i} = ${n*i}`);
// }

// Q9} COUNT HOW MANY NO. B/W 1 AND 15 ARE GREATER THAN 8; LOOP & COUNT CONDITIONALLY

// let count = 0;

// for(let i = 1; i<16 ; i++){
//     if(i>8){
//         count++;
//         console.log(i);
//     }
// }
// console.log(`total count is ${count}`);


//  Q10} ask USER PASSWORD AND PRINT ACCESS STATUS WITH HARDCODED CORRECT PASSWORD

// let password = "heyadii";
// let pass = prompt("Enter the password");
// if(pass===null){
//     console.error("you cancelled it");
// } else {
//     if(pass === password){
//         console.log("Access Granted");
//     } else {
//         console.warn("Access Denied");
//     }
// }


// Q11} ALLOW 3 ATTEMPTS TO ENTER CORRECT PASSWORD AFTER THAT "ACCOUNT LOCKED"

// let password = "heyadii";
// let attempts = 0;
// let pass = prompt("Enter the password");
// while(pass!== password){
//     console.warn("Access Denied");
//     pass = prompt("Enter the password");
//     attempts++;
//     if(attempts>2){
//         console.error("Account Locked");
//         break;
//     } 
// }
// console.log("Access granted");


// Q12} ASK USER FOR WORDS UNTIL THEY TYPE "STOP". COUNT HOW MANY TIMES THEY TYPED "YES". LOOP UNTIL "STOP" IS TYPED . COUNT "YES".

// let word = prompt("chal bol..!");
// let count = 0;
// while(word!=="stop"){
//     if(word==="yes") count++;
//     word = prompt("chal bol..!");
// }
// console.log(`total times yes : ${count}`);

// Q13} PRINT ALL THE NO DIVISIBLE BY 7 B/W 1 TO 50

// for(let i=1; i<51; i++){
//     if(i%7===0){
//         console.log(i);
//     }
// }

// Q14} SUMM OF ALL NUMBERS FROMM 1 TO 30.

// let sum = 0;

// for(let i = 1; i<31; i++){
//     if( i%2 !== 0){
//         sum = sum + i;
//     }
// }
// console.log(sum);


// Q15} KEEP ASKING NUMBER UNTIL USER ENTERS AN EVEN NUMBER USE WHILE LOOP 

// let n = +prompt("enter the number");

// while(n%2!==0){
//    n = +prompt("enter the number");
// }

// Q} ATM :- ALLOW 3 WITHDRAWLS. START WITH 1000 BALANCE. ASK WITHDRAWL AMOUNT 3 TIMES. IF ENOUGH BALANCE -> DEDUCT ; ELSE -> INSUFFICIENT BALANCE 

let balance = 1000;
let count = 0
while(balance>0){
if(count===3) break;
let wd = +prompt("enter the withdrawl amount");
if(wd>balance) {console.error("insufficient balance ");
    console.log(`remaing balance : ${balance}`);
}
else {
    console.log("Amount deducted");
    balance=balance-wd;
    count++;
    console.log(`remaing balance : ${balance}`);
}

}