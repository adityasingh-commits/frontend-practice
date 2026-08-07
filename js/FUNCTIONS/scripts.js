// Q} write a fn sayHello() that prints "hello javascript"

    // function sayHello(){
    //     console.log("Hello Javascript");
    // }
    // sayHello();


// Q} Create a fn add(a,b) that returns their sum and log the result

    // function add(a,b){
    //     return a+b;
    // }
    // console.log(add(2,3));

// Q} Write a function with a default parameter name = "Guest" that prints "Hi <name>".

    // function greet(a="Guest"){
    //     console.log(`Hi ${a}`); //template string
    // }
    // greet();


// Q} Use rest parameteres to make a function that adds unlimited numbers

    // Method 1
    // function addUnlimited(...nums){   // all the parameters will compile in an array called nums
    //         let sum=0;
    //         nums.forEach(function (val){
    //             sum+=val;
    //         });
    //         console.log(sum);
    // }
    // addUnlimited(4,6,3,9,5,3);

    // Method 2
    // function addUnlimited(...nums){
    //     let sum=0;
    //     for(let i = 0; i<nums.length; i++){
    //         sum+=nums[i];
    //     }
    //     console.log(sum);
    // }
    // addUnlimited(4,6,3,9,5,3);

    // Method 3
    // function addUnlimited(...nums){
    //     let sum=nums.reduce(function(acc, val){  //every new element will be passed as val
    //         return acc+val;  //the returned value will be stored in acc
    //     },0);  //default value of acc is 0
    //     console.log(sum);
    // }
    // addUnlimited(3,2);

// Q} create an IIFE that prints "I run instantly!".

    // (function(){
    //     console.log("I run instantly!");
    // })();


// Q} Make a nested fn where the inner one prints a variable from the outer one 

    // function parent(){
    //     let a =12;
    //     function child(){
    //         console.log(a);
    //     }
    //     child();
    // }
    // parent();

// Q} create a array of 5 fruits add one at the end and remove one from the beginning

    // let a=["mango","banana","apple","orange","grapes"];
    // a.push("watermelon");
    // a.unshift("guava");
    // console.log(a);

// Q} use setTimeout() to log "Time is Up" after 2 sec

    // setTimeout(function(){
    //     console.log("Time's Up");
    // },2000); 

//



//  ------day -41 - JavaScript Questions-------

//1. Higher-Order Function**

// Q} Write a higher-order function `runTwice(fn)` that takes another function and executes it two times.

        // function runTwice(fn){
        //     fn();
        //     fn();
        // }
        // runTwice(function(){
        //     console.log("Hello");
        // });


//2. Pure & Impure Functions**

// Q} Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

        // function pure(a,b){
        //     console.log(a+b);
        // }
        // let global = 0;
        // function impure(a){
        //     global++;
        //     console.log(a+global);
        // }
        // impure(2); //3
        // impure(2); //4
        // pure(1,2); //3
        // pure(1,2); //3


//3. Object Destructuring**

// Q} Write a function that uses object destructuring inside parameters to extract and print `name` and `age`.

        // function abcd({name,age}){   // this will make two variable that can be accessed directly without dot operator
        //     console.log(name,age);
        // }
        // abcd({ name: "aditya", age: 21});

//4. Normal Function vs Arrow Function (this Issue)**

        // Arrow function kabhi bhi apna this nahi banata.

        //Normal function hamesha apna this banata hai, aur wo sirf is baat par depend karta hai ki use call kaise kiya gaya hai, na ki wo kis function ke andar likha hua hai.

// Q} Demonstrate the difference between a normal function and an arrow function when used as object methods.

        //  let obj = {
        //     name : "aditya",
        //     fnc : function(){
        //         console.log(this);  //iss this ki value obj hogi 
        //     },
        //     fnc2 : ()=> {
        //         console.log(this);  //iss this ki value window hogi kyuki arrow fn apne this ki value parent(obj) se lega aur obj global scope h jisme this ki value window hoti hai
        //     },
        //     fnc3 : function(){
        //         let fnc31 = () => {
        //         console.log(this); // iss this ki value again obj hogi 
        //         };
        //         fnc31();
        //     },
        //     fn: function () {
        //             function a() {
        //                 console.log(this);   // iski this ki value window hogi
        //             }
        //             a(); // plain fn call --> this = window
        //     }
        //  };
        //  obj.fn();
        //  obj.fnc();
        //  obj.fnc2();
        //  obj.fnc3();

//5. map() Task**

// Q} Given an array of numbers, use `map()` to create a new array where each number is squared.

        // let arr = [1,2,3,4,5,6];
        // let newarr = arr.map(function(val){
        //     return val*val;
        // });
        // console.log(newarr);

//6. filter() & reduce() Tasks**

// Q} Use `filter()` to get only even numbers from an array.

        // let arr = [1,2,3,4,5,6,7,8,9];
        // let newarr = arr.filter(function(val){
        //     return val%2==0;
        // });
        // console.log(newarr);

// Q} Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`.

        // let salary = [1000,2000,3000];
        // let ans = salary.reduce(function(acc,val){
        //     return acc + val;
        // },0);

//7. some() & every() Task**

//Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 characters).

        let name = ["ram","sham","adi","rahul"];
        let ans=name.some(function(val){
            return val.length>3; //true
        });

//8. Object.freeze() & Object.seal()**

//Create an object `user` and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.

        // let user = {
        //     name: "adi",
        //     age:21,
        // };
        // Object.freeze(user); // nothing can be changed or added in user after this line
        // Object.seal(user); // nothing can be added in user after this line
        

// **9. Nested Object Access**

//Create a nested object (`user → address → city`) and access the city name inside it.

        let obj = {
            user: {
                name: "adi",
                address: {
                    city: "roorkee",
                    state: "uttrakhand"
                }

            }
        };
        let {city} = obj.user.address; // destructuring