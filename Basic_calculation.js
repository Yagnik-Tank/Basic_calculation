function add() {
    var a = 5;
    var b = 10;
    console.log(a + b);
}
function sub() {
    var a = 5;
    var b = 10;
    console.log(a - b);
}
function mul() {
    var a = 5;
    var b = 10;
    console.log(a * b);
}
function divi() {
    var a = 5;
    var b = 10;
    console.log(a / b);
}
function suqa() {
    var a = 5;
    console.log(a * a);
}
function cube() {
    var a = 5;
    console.log(a * a * a);
}
function evenodd() {
    var a = 5;
    if (a % 2 == 0)
        console.log("even");
    else
        console.log("odd");
}
function max() {
    var a = 10;
    var b = 20;
    if (a > b)
        console.log(a);
    else
        console.log(b);
}
function min() {
    var a = 10;
    var b = 20;
    if (a < b)
        console.log(a);
    else
        console.log(b);
}
function simpleInterest() {
    var p = 1000;
    var r = 5;
    var t = 2;
    var si = (p * r * t) / 100;
    console.log(si);
}
function totalMarks() {
    var m1 = 70;
    var m2 = 80;
    var m3 = 75;
    console.log(m1 + m2 + m3);
}
function percentage() {
    var total = 225;
    var per = (total / 300) * 100;
    console.log(per);
}
function grade() {
    var per = 75;
    var result;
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
    var units = 150;
    var amount;
    if (units <= 100)
        amount = units * 2;
    else if (units <= 200)
        amount = units * 3;
    else
        amount = units * 5;
    console.log(amount);
}
function grossSalary() {
    var basic = 10000;
    var hra = 2000;
    var da = 1500;
    var gross = basic + hra + da;
    console.log(gross);
}
function netSalary() {
    var gross = 13500;
    var tax = 1500;
    var net = gross - tax;
    console.log(net);
}
function checkNumber() {
    var n = -5;
    var result;
    if (n > 0)
        result = "Positive";
    else if (n < 0)
        result = "Negative";
    else
        result = "Zero";
    console.log(result);
}
function factorial() {
    var n = 5;
    var fact = 1;
    for (var i = 1; i <= n; i++) {
        fact = fact * i;
    }
    console.log(fact);
}
function swap() {
    var a = 10;
    var b = 20;
    var temp = a;
    a = b;
    b = temp;
    console.log(a, b);
}
function temperature() {
    var c = 30;
    var f = (c * 9 / 5) + 32;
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
