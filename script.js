
let operation = {
    id:0,
    no1:0,
    no2:0,
    result:0,
    submission:0
}

let operations = [];

let randomNo1 = document.getElementById('no1');
let randomNo2 = document.getElementById('no2');

let inputValue = document.getElementById("input");

let correct = document.getElementById("correct");
let wrong = document.getElementById("wrong");

let correctValue = 0, wrongValue = 0;

let operator = document.getElementById("operator");

let operators = document.getElementsByClassName("operation")

let currentOperator;

let digits;

let index = 0;

function generateRandomNo(){
    let random = Math.floor(Math.random() * 10);
    // console.log(random);
    return random;
}

function generateDoubleDigitRandomNo(){
    let random = Math.floor(Math.random() * 100);
    // console.log(random);
    return random;
}

function generateThreeDigitRandomNo(){
    let random = Math.floor(Math.random() * 1000);
    // console.log(random);
    return random;
}

function selectOperation(event){
    currentOperator = event;
    digits = "";
    console.log(currentOperator);
}

function selectDigits(event){
    if(currentOperator == '+'){
        addition(event);
    } else if(currentOperator == '-'){
        subtraction(event);
    } else if(currentOperator == '*'){
        multiplication(event);
    } else if(currentOperator == '/'){
        division(event);
    }
}

function addition(event){

    if(event == "double"){
        additionTwoDigitsNos();
        digits = "double";
        return;
    }

    if(event == "triple"){
        additionThreeDigitsNos();
        digits = "triple";
        return;
    }    

    operation.id = index;

    operation.no1 = generateRandomNo();
    randomNo1.textContent = operation.no1;

    operation.no2 = generateRandomNo();
    randomNo2.textContent = operation.no2;

    operator.textContent = '+';

    operation.result = operation.no1 + operation.no2;
    console.log("Result: ", operation.result);

    operations.push(operation);

    

    index++; 
}
function additionTwoDigitsNos(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateDoubleDigitRandomNo();
    randomNo1.textContent = operation.no1;

    operation.no2 = generateDoubleDigitRandomNo();
    randomNo2.textContent = operation.no2;

    operator.textContent = '+';

    operation.result = operation.no1 + operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}
function additionThreeDigitsNos(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateThreeDigitRandomNo();
    randomNo1.textContent = operation.no1;

    operation.no2 = generateThreeDigitRandomNo();
    randomNo2.textContent = operation.no2;

    operator.textContent = '+';

    operation.result = operation.no1 + operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}


function subtraction(event){

    if(event == "double"){
        subtractionTwoDigitsNos();
        digits = "double";
        return;
    }

    if(event == "triple"){
        subtractionThreeDigitsNos();
        digits = "triple";
        return;
    }

    let index = 0;

    operation.id = index;

    operation.no1 = generateRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '-';

    operation.result = operation.no1 - operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}
function subtractionTwoDigitsNos(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateDoubleDigitRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateDoubleDigitRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '-';

    operation.result = operation.no1 - operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}
function subtractionThreeDigitsNos(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateThreeDigitRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateThreeDigitRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '-';

    operation.result = operation.no1 - operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}


function multiplication(event){

    if(event == "double"){
        multiplicationTwoDigitsNos();
        digits = "double";
        return;
    }

    if(event == "triple"){
        multiplicationThreeDigitsNos();
        digits = "triple";
        return;
    }

    let index = 0;

    operation.id = index;

    operation.no1 = generateRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '*';

    operation.result = operation.no1 * operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}
function multiplicationTwoDigitsNos(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateDoubleDigitRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateDoubleDigitRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '*';

    operation.result = operation.no1 * operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}
function multiplicationThreeDigitsNos(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateThreeDigitRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateThreeDigitRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '*';

    operation.result = operation.no1 * operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}

function division(){
    let index = 0;

    operation.id = index;

    operation.no1 = generateRandomNo();
    randomNo1.innerHTML = operation.no1;

    operation.no2 = generateRandomNo();
    randomNo2.innerHTML = operation.no2;

    operator.textContent = '/';

    operation.result = operation.no1 / operation.no2;
    console.log("Result: ", operation.result);

    operation.submission = document.getElementById('input').value;

    operations.push(operation);

    index++; 
}

inputValue.addEventListener("keydown", function (e){
    if(e.code === "Enter" || e.code === "NumpadEnter"){
        if(operation.result == inputValue.value){
            correct.innerHTML = ++correctValue;

            operation.submission = document.getElementById('input').value;

            localStorage.setItem(`Calculations${index}`, JSON.stringify(operation));

            console.log(JSON.parse(localStorage.getItem(`Calculations${index}`)));
        } else {
            wrong.innerHTML = ++wrongValue;
        }        
    
        inputValue.value = '';
    
        if(operator.textContent == '+'){
            if(digits == "double"){
                additionTwoDigitsNos();
            } else if(digits == "triple"){
                additionThreeDigitsNos();
            } else {
                addition();
            }
        } else if(operator.textContent == '-'){
            if(digits == "double"){
                subtractionTwoDigitsNos();
            } else if(digits == "triple"){
                subtractionThreeDigitsNos();
            } else {
                subtraction();
            }
        } else if(operator.textContent == '*'){
            if(digits == "double"){
                multiplicationTwoDigitsNos();
            } else if(digits == "triple"){
                multiplicationThreeDigitsNos();
            } else {
                multiplication();
            }
        } else if(operator.textContent == '/'){
            division();
        }
    }
});

// operators.addEventListener("click", function () {
//     operators.className += "active";
// });