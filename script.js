let firstNumber = "";
let secondNumber = "";
let operators = "";
let answer = "";

let screen = document.getElementById("screen");


screen.oninput = function () {
    document.getElementById("screen").innerHTML = screen.value;
};


screen.onchange = function () {
    document.getElementById("screen").innerHTML = screen.value;
};


document.getElementById("screen").onsubmit = function () {
    return false;
};


function digit(digit) {

    let current = screen.value;

    current = current + digit;

    screen.value = current;

    updateResult();
}


function operator(operatorsValue) {

    let current = screen.value;

    current = current + operatorsValue;

    screen.value = current;

    updateResult();
}


function setdigit(number) {

    screen.value = screen.value + number;

    updateResult();
}


function setoperators(operatorsValue) {

    screen.value = screen.value + operatorsValue;

    updateResult();
}


function addition(value) {

    let split = value.split("+");

    firstNumber = parseFloat(split[0]);

    secondNumber = parseFloat(split[1]);

    answer = firstNumber + secondNumber;

}


function subtraction(value) {

    let split = value.split("-");

    firstNumber = parseFloat(split[0]);

    secondNumber = parseFloat(split[1]);

    answer = firstNumber - secondNumber;

}


function multiplication(value) {

    let split = value.split("*");

    firstNumber = parseFloat(split[0]);

    secondNumber = parseFloat(split[1]);

    answer = firstNumber * secondNumber;

}


function division(value) {

    let split = value.split("/");

    firstNumber = parseFloat(split[0]);

    secondNumber = parseFloat(split[1]);

    answer = firstNumber / secondNumber;

}


function applyPercent() {
    let percent = document.getElementById("screen");
    screen.value=parseFloat(screen.value) / 100;
}


function calculate() {

    let value = screen.value;

    if (value.includes("+")) {

        addition(value);
    }

    else if (value.includes("-")) {

        subtraction(value);
    }

    else if (value.includes("*")) {

        multiplication(value);
    }

    else if (value.includes("/")) {

        division(value);
    }

    else if (value.includes("%")) {

        percentage(value);
    }

    screen.value = answer;

    updateResult();
}


function clearAll() {

    screen.value = "";

    updateResult();
}


function deleteOne() {

    let value = screen.value;

    screen.value = value.slice(0, -1);

    updateResult();
}


function updateResult() {

    document.getElementById("screen").innerHTML = screen.value;
}
 setInterval(timer,1000);
        function timer(){
            let today=new Date();
            let time=today.toLocaleTimeString();
            
            document.getElementById("rat").innerHTML=time;
            
}
let username = prompt("Enter Username");
let rate = document.getElementById("rate");

let time = new Date().getHours();

if (time < 12) {
    rate.innerHTML = `Good Morning, ${username}`;
}
else if (time < 18) {
    rate.innerHTML = `Good Afternoon, ${username}`;
}
else {
    rate.innerHTML = `Good Evening, ${username}`;
}

        