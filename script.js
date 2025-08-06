let equation = document.querySelector('#equation');
let currentEquation='0';
equation.textContent=currentEquation;
function addNumber(num){
    if(currentEquation=='0'){
        currentEquation=num;
    }
    else{
        currentEquation+=num;
    }
    equation.textContent=currentEquation;
}
function addOperator(operator){
    let operators=['/','*','-','+'];
    let lastChar = currentEquation[currentEquation.length-1];
    if(operators.includes(lastChar)){
        currentEquation = currentEquation.slice(0,-1)+operator;
    }
    else{
        currentEquation+=operator;
    }
    equation.textContent=currentEquation
}