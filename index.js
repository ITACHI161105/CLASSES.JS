// const fs = require("fs");

// const content = fs.readFileSync("a.txt","utf-8")
// console.log(content);

// function sum(a,b){
//     return a+b;
// }

// const answer = sum(2,3);
// console.log(answer)

// function transform(i){
//     return i*2
// }
// synchronous VS Asynch code 

// console.log(' I ');

// console.log(' eat ');


// setTimeout(()=>{
//     console.log("ice cream ")
// },4000)



// console.log(' with a ');

// console.log('spoon ');

// Asynchronous 

// CALLBACKS


let stocks = {
    Fruits:["strawberry","grapes","banana","apple"],
    Liquid:['water','ice'],
    holder:['cone','cup','stick'],
    toppings:['chocolate','peanuts']
};

// console.log(stocks.Fruits[2]);
// console.log(stocks.Liquid[0,1]);

let order =(Fruits_name, call_production)=>{
setTimeout(()=>{
console.log(`${stocks.Fruits[Fruits_name]} was selected`)
call_production();

},2000); 
};

let production =()=>{
    setTimeout(()=>{
        console.log("production is started");
         setTimeout(()=>{
                console.log("the fruit has been chopped");
         setTimeout(()=>{
            console.log(`${stocks.Liquid[0]} and ${stocks.Liquid[1]}`);
          setTimeout(()=>{
            console.log("machine has been started")
            setTimeout(()=>{
            console.log(`${stocks.holder[0]} and ${stocks.holder[1]} and ${stocks.holder[2]}`);
            setTimeout(()=>{
                console.log(`${stocks.toppings[0]} and ${stocks.toppings[1]}`);
            },3000);
            setTimeout(()=>{
                console.log("serve ice Cream");
            },2000)
                 },2000);
                },1000);
            },2000);
        },1000)
    },1000);
};
order(0,production);




setTimeout(()=>{

},2000)


order(0,production);