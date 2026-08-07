//MAP()

    // let arr = [11,62,3,4,25];

    //map sisrf tab use karo jab ek new array banana h purane array ke data ke basis par

    //map dikhte hi man mein ek black array bana liya karo aur map ke ander ka funct jo return kar usko uss new array mein daalte jao

    // let newarr = arr.map(function(val){
    //     if (val>10) return val; 
    // });


//FILTER()

    // let arr = [1,2,3,4,5,6,7,8];
    // arr.filter(function(val){
    //     if (val>4) return true; 
    // });

//REDUCE()

    // let arr = [1,2,3,4,5,6,7,8,9,10];
    // let ans = arr.reduce(function(accumulator,val){
    //     return accumulator + val; //returned valuve will be stored in accumulator
    // }, 0); // 0 is default value of accumulator


//FIND()

    // let arr =[1,2,3,1,5,6,7,8,9];

    // let va = arr.find(function(val){
    //     return val===1;
    // });

//SOME()

    // let arr = [10,20,90];
    // let any = arr.some(function (val){
    //     return val>85;
    // });

//EVERY()

    // let arr = [10,20,90];
    // let any = arr.every(function (val){
    //     return val>85;
    // });


//DESTRUCTURE

    // let arr = [1,2,3,4,5];
    // let [a,b,,c]=arr; //a=1 b=2 c=4


//SPREAD OPERATOR

    // let arr = [1,2,3,4,5];
    // let arr2= [...arr]; //copy of arr


//INSER RED AND BLUE AT INDEX 1 INN THIS ARRAY

    // let colors = ["green","yellow"];
    // colors.splice(1,0, "red", "blue"); // from[1]--- remove 0 members --- add "red", "blue"


//EXTRACT ONLY THE MIDDLE 3 ELEMENTS FROM THE ARRAY

    // let arr = [1,2,3,4,5,];
    // let arr2=arr.slice(1,4); // from[1] to 4th element ---2,3,4
    // console.log(arr2);

//USE .MAP() TO SQUARE EACH NUMBER

    // let arr = [1,2,3,4];
    // let arr2 = arr.map(function(val){
    //     return val*val;
    // });

//USE .FILTER() TO KEEP NUMBERS GREATER THAN 10

    // let arr = [5,12,8,20,3];
    // let arr2 = arr.filter(function(val){
    //     return val>10;
    // });

//DESTRUCTURE THIS ARRAY TO GET FIRSTNAME AND LASTNAME

    // let name=["aditya","singh"];
    // let[first,last]=name;

//CLONE THIS ARRAY COMPLETELY {NOT BY REFERENCE}

    let arr=[1,2,3];
    let arr2 = [...arr];