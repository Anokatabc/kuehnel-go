let keyboardListeners = false;

function handleKeyboardInput(event){
    if (!keyboardListeners) return;

    const key = event.key;

    //0-9
    if (key >= '0' && key <= '9'){
        event.preventDefault();
        simulateNumberClick(key);
    }
    if (key === 'Escape'){
        event.preventDefault();
        simulateClearClick(key);
    }
    if (key === 'Backspace'){
        event.preventDefault();
        simulateBackClick(key);
    }
    if (key === 'Enter'){
        event.preventDefault();
        simulateEqualsClick(key);
    }
    if (key === '+'){
        event.preventDefault();
        simulateOperatorClick(key);
    }
    if (key === '-'){
        event.preventDefault();
        simulateOperatorClick(key);
    }
    if (key === '*'){
        event.preventDefault();
        simulateOperatorClick(key);
    }
    if (key === '/'){
        event.preventDefault();
        simulateOperatorClick(key);
    }
    if (key === ','){
        event.preventDefault();
        simulateCommaClick(key);
    }
}

function simulateNumberClick(number) {
    const button = document.querySelector(`[data-num="${number}"]`);
    if (button){
        animateButton(button);
        button.blur();
        button.click();
    }
}
function simulateOperatorClick(operator) {
    const button = document.querySelector(`[data-op="${operator}"]`);
    if (button){
        animateButton(button);
        button.blur();
        button.click();
    }
}
function simulateCommaClick(commaButton) {
    const button = document.getElementById('comma-btn');
    if (button){
        animateButton(button);
        button.blur();
        button.click();
    }
}
function simulateClearClick(clearAllBtn) {
    const button = document.getElementById('clear-all-btn');
    if (button){
        animateButton(button);
        button.blur();
        button.click();
    }
}
function simulateBackClick(backspaceBtn) {
    const button = document.getElementById('backspace-btn');
    if (button){
        animateButton(button);
        button.blur();
        button.click();
    }
}
function simulateEqualsClick(equalsBtn) {
    const button = document.getElementById('equals-btn');
    if (button){
        animateButton(button);
        button.blur();
        button.click();
    }
}

function animateButton(button){
    if (!button) return;

    button.classList.add('button-pressed');

    setTimeout(() => {
        button.classList.remove('button-pressed');
    }, 150);
}

document.addEventListener('keydown', handleKeyboardInput);

const toggleKeyboard = document.getElementById('activate-calculator')
toggleKeyboard.addEventListener('change', () => {    
    // keyboardListeners = (document.getElementById('activate-calculator').checked) ? true : false;
    keyboardListeners = toggleKeyboard.checked;
});

const output = document.getElementById('result');
const cache = document.getElementById('cache');
const operationButtons = document.querySelectorAll('.operation-btn');
const numberButtons = document.querySelectorAll('.number-btn');
const commaButton = document.getElementById('comma-btn');
const back = document.getElementById('backspace-btn');
const clear = document.getElementById('clear-all-btn');
const equalsButton = document.getElementById('equals-btn');

let selectedOperation = null;
let lastCached = null;
let lastCachedArray = [];

operationButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (output.textContent == '(Warte auf Zahleneingabe)') return;

        // const currentOp = this.dataset.op;
        // const lastChar = 
        // (   output.textContent.includes('+') || 
        //     output.textContent.includes('-') || 
        //     output.textContent.includes('*') || 
        //     output.textContent.includes('/'))   
        //     ? output.textContent.match(/\*|\/|\+|\-/).toString() 
        //     : ""; //ggf. optimieren

        //     function isValidMinusContext(){
        //         return currentOp === '-' && (lastChar === '*' || lastChar === '/')
        //     }

            

        //Boolean(output.textContent.match(/\+|\-|\*|\//))
        if (output.textContent == '+' || output.textContent == '-' || output.textContent == '*' || output.textContent == '/'){
            
            selectedOperation = this.dataset.op;
            console.log('Cache angepasst. Neu gewählte Operation:', selectedOperation);
            // putCache();
            // cache.textContent = cache.textContent.slice(-1, 1);
            output.textContent = selectedOperation;
            // cache.textContent.slice(cache.textContent.length, 0, 'x')
        } else {
            selectedOperation = this.dataset.op;
            console.log('Gewählte Operation:', selectedOperation);
            putCache();
            output.textContent = selectedOperation;
        }
    });
});

// operationButtons.forEach(button => {
//     button.addEventListener('click', function() {
//         if (Boolean(output.textContent.match(/\+|\-|\*|\//))){
//             cache.textContent.length-2;
//             output.textContent.length-1;
//             selectedOperation = this.dataset.op;
//             console.log('Cache angepasst. Neu gewählte Operation:', selectedOperation);
//             putCache();
//             output.textContent = selectedOperation;
//         } else {
//             selectedOperation = this.dataset.op;
//             console.log('Gewählte Operation:', selectedOperation);
//             putCache();
//             output.textContent = selectedOperation;
//         }
//     });
// });

numberButtons.forEach(button => {
    button.addEventListener('click', function() {
        if (output.textContent === '(Warte auf Zahleneingabe)') output.textContent = "";
        let clickedNumber = this.dataset.num;
        console.log('Zahl geklickt:', clickedNumber);
        output.textContent += clickedNumber;
    });
});

commaButton.addEventListener('click', comma);

function comma (){
    // let comma = 1;
    output.textContent += ",";
    console.log('Komma geklickt. Was nun?')
}

equalsButton.addEventListener('click', createCalculateArrays);

function createCalculateArrays(){
    if (output.textContent == '(Warte auf Zahleneingabe)' || output.textContent.includes('=')) return;

    putCache();

    let numbersToCalculate = cache.textContent.split(/[\+\-\*\/]/).map(num => parseFloat(num.replace(',', '.')));
    let operatorsToCalculate = cache.textContent.match(/[\+\-\*\/]/g) || [];
    console.log('Zahlen:', numbersToCalculate);
    console.log('Operatoren:', operatorsToCalculate);


    // let operatorCount = cache.textContent.search("\*|\/|\+|\-");
    // for (let i=0;i<operatorCount;i++){
        // numbersToCalculate = cache.textContent.split("/[\*\/\+\-]/");

        // for (const element of cache.textContent){
        //     if (element.match(/[\+\-\*\/]/)) operatorsToCalculate.push(element);
        // }
    // }
    
    let tempOutput = "";
    for (let i = 0;i<operatorsToCalculate.length;i++){
        tempOutput += numbersToCalculate[i];
        tempOutput += operatorsToCalculate[i];
    }
    // tempOutput += numbersToCalculate.pop();
    tempOutput += numbersToCalculate.slice(-1);

    console.log("tempOutput:",tempOutput)



    calculate(numbersToCalculate, operatorsToCalculate);
}

function calculate(numbers, operators){
    
let dotResult = 0;
let dashResult = 0;
let result = 0;
// for (let i = 0; i < operators.filter(op => op === '*' || op === '/').length; i++){
//     //Ansatz 1
//     if (operators[i] == '*' || operators[i] == '/'){
//         dotResult = (operators[i] == '*') ? numbers[0]*numbers[1] : numbers[0]/numbers[1];
//         numbers.splice(0,2);
//         numbers.unshift(dotResult);
//         // operators.splice(i);
//         console.log(`Nach Operation ${i}: numbers =`, numbers, `operators =`, operators);
//     }
// }

for (let i = 0; i < operators.length; i++){
    if (operators[i] == '*' || operators[i] == '/'){
        // console.log(`Vor Operation ${i}: numbers =`, numbers, `operators =`, operators);
        dotResult = (operators[i] == '*') ? numbers[i]*numbers[i+1] : numbers[i]/numbers[i+1]
        numbers.splice(i, 2, dotResult)
        operators.splice(i, 1)
        i--;
        console.log(`Nach Operation ${i}: numbers =`, numbers, `operators =`, operators);
    } 
}
for (let i = 0; i < operators.length; i++){
    // console.log(`Vor Operation ${i}: numbers =`, numbers, `operators =`, operators);
    dashResult = (operators[i] == '+') ? numbers[i]+numbers[i+1] : numbers[i]-numbers[i+1]
    numbers.splice(i, 2, dashResult)
    operators.splice(i, 1)
    i--;
    console.log("dashResult=",dashResult)
    console.log(`Nach Operation ${i}: numbers =`, numbers, `operators =`, operators);
}

console.log("Gesamtergebnis: ",numbers[0])
//output.textContent = `=${numbers[0]}`
output.textContent = `=${formatResult(numbers[0])}`
// console.log("operators length * or /: ",operators.filter(op => op === '*' || op === '/').length)
}

function formatResult(number){
    let numberString;
    
    // Behandle wissenschaftliche Notation
    if (number.toString().includes('e')) {
        console.log('Wissenschaftliche Notation erkannt:', number);
        
        // Versuche die vollständige Zahl darzustellen
        if (Number.isInteger(number) && Math.abs(number) < 1e20) {
            numberString = number.toFixed(0);
        } else {
            // Für sehr große Zahlen: Zeige wissenschaftliche Notation
            return number.toExponential(2) + " (zu groß für vollständige Darstellung)";
        }
    } else {
        numberString = number.toString();
    }
    
    // Behandle Dezimalzahlen
    let parts = numberString.split('.');
    let integerPart = parts[0];
    let decimalPart = parts[1] ? ',' + parts[1] : '';
    
    if (integerPart.length >= 4){
        const numberArray = integerPart.split("");
        let dotCount = 0;
        for (let i = numberArray.length - 3; i >= 1; i -= 3){
            numberArray.splice(i, 0, ".");
            dotCount++;
        }
        console.log(getNumberDesignation(dotCount));
        return numberArray.join("") + decimalPart + " " + getNumberDesignation(dotCount);
    } else {
        return numberString + decimalPart;
    }
}

function getNumberDesignation(dotCount){
    const designations = [
        '', //0
        'Tausend', //1.000
        'Million(en)', //1.000.000
        'Milliarde(n)', //1.000.000.000
        'Billion(en)', //1.000.000.000.000
        'Billiarde(n)', //1.000.000.000.000.000
        'Trillion(en)', //1.000.000.000.000.000.000
        'Trilliarde(n)', //1.000.000.000.000.000.000.000
        'Quadrillion(en)', //1.000.000.000.000.000.000.000.000
        'Quadrilliarde(n)', //1.000.000.000.000.000.000.000.000.000
    ]
    return designations[dotCount];
}

function putCache(){
        if (cache.textContent === '(Cache)') cache.textContent = "";
        lastCached = output.textContent;
        lastCachedArray += lastCached;
        cache.textContent += output.textContent;
}

back.addEventListener('click', function(){
    if (output.textContent == '(Warte auf Zahleneingabe)' || output.textContent.includes('=')) return;

    if (output.textContent === "+" || output.textContent === "-" || output.textContent === "*" || output.textContent === "/"){
        output.textContent = lastCached;
        cache.textContent = cache.textContent.slice(0, -lastCached.length)
    } else {
        output.textContent = output.textContent.slice(0, -1)
    }
});

clear.addEventListener('click', function(){
    output.textContent = "(Warte auf Zahleneingabe)";
    cache.textContent = "(Cache)";
    lastCached = null;
    numbersToCalculate = null;
    operatorsToCalculate = null;
});