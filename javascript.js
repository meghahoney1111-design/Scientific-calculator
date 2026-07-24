const display = document.getElementById("display");

function add(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = "";
}

function del() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expr = display.value;

        expr = expr
            .replace(/sin\(/g, "Math.sin(")
            .replace(/cos\(/g, "Math.cos(")
            .replace(/tan\(/g, "Math.tan(")
            .replace(/log\(/g, "Math.log10(")
            .replace(/ln\(/g, "Math.log(");

        display.value = eval(expr);
    } catch {
        display.value = "Error";
    }
}