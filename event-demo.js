const EventEmitter = require("events");

const event = new EventEmitter();

event.on("greet", (name) => {
    console.log(`Hello, ${name}!`);
});

event.on("exit", (code) => {
    console.log(`Exit event received with code ${code}.`);
});

event.on("click", () => {
    console.log("Listener 1: button clicked");
});

event.on("click", () => {
    console.log("Listener 2: update interface");
});

event.emit("greet", "Student");
event.emit("exit", 0);
event.emit("click");

console.log("1. Synchronous start");

process.nextTick(() => {
    console.log("2. process.nextTick callback");
});

setTimeout(() => {
    console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
    console.log("4. setImmediate callback");
});

console.log("5. Synchronous end");