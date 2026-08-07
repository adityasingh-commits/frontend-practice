// let obj = {
//     name: "adi",
//     age:21,
//     marks: {
//         maths:{
//             intr:25,
//             extr:65
//         }
//     }
// };
// let aa = "name"
// console.log(obj[aa]); //adi
// console.log(obj.name); //adi
// console.log(obj.marks.maths.intr); //deeper object 
// console.log(obj?.marks?.maths?.utu?.intr); //optional chaining to avoid error

// let {intr,extr} =obj.marks.maths; //destructuring for making easily accessible variables


// for(let key in obj){
//     // console.log(key);
//     //obj.key is wrong 
//     //obj[key] is right
//     console.log(key,obj[key]);
// }

// let obj2={...obj};  //spread operator for objects { but only top level values are real copies whereas the deep values are references}---> solution -->deep clone

// let obj3 = Object.assign({},obj); //same as spread operator

// //deep clone
// let obj4 = JSON.parse(JSON.stringify(obj));  //this will be the complete exact copy of obj and changes made to obj4 will not affect the original obj


//destructure the key "first-name" as a variable called firstname

// const user = {
//     "first-name":"aditya",
// };
// let {"first-name": firstname} = user;

//use object.entries() to print all key value pairs 

// const course = {
//     title: "js",
//     duration: "4 weeks",
// };
// Object.entries(course).forEach(function(val){
//     console.log(val[0] + ": " + val[1]);  //title: js duration: 4 weeks
// });


