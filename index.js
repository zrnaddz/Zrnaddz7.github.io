const output = document.getElementById('output');

const zero = document.getElementById('zero');
const one = document.getElementById('one');
const two = document.getElementById('two');
const three = document.getElementById('three');
const four = document.getElementById('four');
const five = document.getElementById('five');
const six = document.getElementById('six');
const seven = document.getElementById('seven');
const aight = document.getElementById('aight');
const nine = document.getElementById('nine');


const removeone = document.getElementById('removeone');
const removeall = document.getElementById('removeall');
const hnd = document.getElementById('100%');


const equal = document.getElementById('equal');
const point = document.getElementById('point');
const plus = document.getElementById('plus');
const mines = document.getElementById('mines');
const times = document.getElementById('times');
const divide = document.getElementById('divide');





equal.addEventListener('click', function(){
    output.value = eval(output.value)
})




divide.addEventListener('click', function(){
    output.value = output.value + "/";
});

point.addEventListener('click', function(){
    output.value = output.value + ".";
});

mines.addEventListener('click', function(){
    output.value = output.value + "-";
});

times.addEventListener('click', function(){
    output.value = output.value + "*";
});

plus.addEventListener('click', function(){
    output.value = output.value + "+";
});





removeone.addEventListener('click', function(){
    output.value = output.value.slice(0, -1);
});

removeall.addEventListener('click', function(){
    output.value = "";
});

hnd.addEventListener('click', function(){
    output.value = output.value + "%";
})



zero.addEventListener('click', function(){
    output.value = output.value + "0";
});

one.addEventListener('click', function(){
    output.value = output.value + "1";
});

two.addEventListener('click', function(){
    output.value = output.value + "2";
});

three.addEventListener('click', function(){
    output.value = output.value + "3";
});

four.addEventListener('click', function(){
    output.value = output.value + "4";
});

five.addEventListener('click', function(){
    output.value = output.value + "5";
});

six.addEventListener('click', function(){
    output.value = output.value + "6";
});

seven.addEventListener('click', function(){
    output.value = output.value + "7";
});

aight.addEventListener('click', function(){
    output.value = output.value + "8";
});

nine.addEventListener('click', function(){
    output.value = output.value + "9";
});











