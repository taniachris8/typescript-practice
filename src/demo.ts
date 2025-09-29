// const message = "hello world";
// console.log(message);

// let totalAmount: number = 0;
// // totalAmount = "много"; //error TS2322: Type 'string' is not assignable to type 'number'.

// totalAmount = null;

// let totalAmount: number | string = 0;
// totalAmount = "много";

// let totalAmount: any = 0; // any type
// totalAmount = {};

// let bonus: number;
// let totalAmount: number = 0;

// //if the function returns a number
// function calculateBonus(amount: number): number {
//     return Math.ceil(amount * 0.01);
// }

// //if the function doesn't return anything
// function calculateBonus2(amount: number): void {
   
// }

//структурная типизация:
// type Item = {
//     id: number,
//     name: string,
//     author: string,
//     pages?: number, //optional value
// }

// let item: Item = {
//     id: 1008,
//     name: "Meteora",
//     author: "Linkin Park",
// };

// item = {
//     id: 1007,
//     name: "Hello",
//     author: "Helloy Helloy",
//     pages: 1000,
// };

// function addToCart(item): void {

// }
//Интерфейсы  - проверка объекта на наличие свойств 
//некоторые свойства могут быть опциональными
interface Buyable { 
    id: number,
    name: string,
    getInfo(): void, // function as a value that doesn't return anything
    readonly price: number, // readonly - the price can't be changed 
    discount?: number, // optional value
};

function addToCart(item: Buyable): void { 

}






