let num1=Number(prompt("enter first number"))
let opr=prompt("enter operation (+,-,*,/)")
let num2=Number(prompt("enter first number"))
let result=""
let contact=document.getElementById("contant")
let number1=document.getElementById("num1")
let number2=document.getElementById("num2")
let operation=document.getElementById("op")

switch(opr){
    case '+':
        result=num1+num2;
        break;
        case "-":
        result= num1-num2;
        break;
        case "*":
            result= num1*num2;
        break;
    case "/":
        if (num2==0)
            alert("cannot divide by zero")
        else
        result=num1/num2
    break;
    default:
        alert ("invalid operation")
    }
let Result=document.getElementById("result")
number1.innerHTML="Number 1 :"+num1
number2.innerHTML="Number 2 :"+num2
operation.innerHTML="operation :"+opr
Result.innerHTML= num1 + "+" + num2 + "=" + result

