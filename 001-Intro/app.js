import {add, subtract} from './math.js' //named exports
import {multiply as times} from './math.js'
import * as math from "./math.js"
import greeting from './greetings.js';
import { greetings } from './greetings.js'; //named exports with alias

console.log("Hello world From Node js")
console.log("Hello from Watch")


console.log("1, start");
setTimeout(() => console.log("4, done working!!"), 1000);
console.log('2, still working');




console.log(add(30, 40));
console.log(subtract(40, 30));
console.log(times(30, 40));
console.log(math.add(10, 7));
console.log(math.subtract(40, 30));
console.log(math.multiply(30, 40));
console.log(math.divide(40, 30));
console.log(greeting("amina"))
console.log(greetings())
