function add(){
    const a: number = 5;
    const b: number = 10;
    console.log(a+b);
}
function sub(){
    const a: number = 5;
    const b: number = 10;
    console.log(a-b);
}
function mul(){
    const a: number = 5;
    const b: number = 10;
    console.log(a*b);
}
function divi(){
    const a: number = 5;
    const b: number = 10;
    console.log(a/b);
}
function suqa(){
    const a: number = 5;
    console.log(a*a);
}
function cube(){
    const a: number = 5;
    console.log(a*a*a);
}
function evenodd(){
    const a: number = 5;
    if(a%2==0)
        console.log("even");
    else
    console.log("odd");
}
function max() {
    const a: number = 10;
    const b: number = 20;
    if (a > b)
        console.log(a);
    else
        console.log(b);
}
function min() {
    const a: number = 10;
    const b: number = 20;
    if (a < b)
        console.log(a);
    else
        console.log(b);
}
function simpleInterest() {
    const p: number = 1000;
    const r: number = 5;
    const t: number = 2;
    const si: number = (p * r * t) / 100;
    console.log(si);
}
function totalMarks() {
    const m1: number = 70;
    const m2: number = 80;
    const m3: number = 75;
    console.log(m1 + m2 + m3);
}
function percentage() {
    const total: number = 225;
    const per: number = (total / 300) * 100;
    console.log(per);
}
function grade() {
    const per: number = 75;
    let result: string;

    if (per >= 80)
        result = "Grade A";
    else if (per >= 60)
        result = "Grade B";
    else if (per >= 40)
        result = "Grade C";
    else
        result = "Fail";

    console.log(result);
}
function bill() {
    const units: number = 150;
    let amount: number;

    if (units <= 100)
        amount = units * 2;
    else if (units <= 200)
        amount = units * 3;
    else
        amount = units * 5;

    console.log(amount);
}
function grossSalary() {
    const basic: number = 10000;
    const hra: number = 2000;
    const da: number = 1500;
    const gross: number = basic + hra + da;
    console.log(gross);
}
function netSalary() {
    const gross: number = 13500;
    const tax: number = 1500;
    const net: number = gross - tax;
    console.log(net);
}
function checkNumber() {
    const n: number = -5;
    let result: string;

    if (n > 0)
        result = "Positive";
    else if (n < 0)
        result = "Negative";
    else
        result = "Zero";

    console.log(result);
}
function factorial() {
    const n: number = 5;
    let fact: number = 1;

    for (let i: number = 1; i <= n; i++) {
        fact = fact * i;
    }
    console.log(fact);
}
function swap() {
    let a: number = 10;
    let b: number = 20;
    const temp: number = a;

    a = b;
    b = temp;

    console.log(a, b);
}
function temperature() {
    const c: number = 30;
    const f: number = (c * 9 / 5) + 32;
    console.log(f);
}

add();
sub();
mul();
divi();
suqa();
cube();
evenodd();
max();
min();
simpleInterest();
totalMarks();
percentage();
grade();
bill();
grossSalary();
netSalary();
checkNumber();
factorial();
swap();
temperature();