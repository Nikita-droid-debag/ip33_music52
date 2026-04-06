function summ() {
    let a =Number(document.getElementById('v1').value)
    let b =Number(document.getElementById('v2').value)
    let c
    let sign = document.getElementById('action').value

if (sign == '+') {
    c = a + b
}
else if (sign == '-') {
    c = a - b
}
else if (sign == '*') {
    c = a * b    
}
else if (sign == '/') {
    if (b == 0) {
        alert('Деление на ноль')
        return
    }
    c = a / b
}
console.log( '${a} ${sign} ${b} = ${c}' )
}