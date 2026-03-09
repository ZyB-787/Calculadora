const display = document.getElementById('display');

// Escribir en la pantalla
function appendToDisplay(value) {
    if (display.value === '0') {
        display.value = value;
    } else {
        display.value += value;
    }
}

// Borrar todo
function clearDisplay() {
    display.value = '0';
}

// Borrar el último número
function deleteLast() {
    display.value = display.value.slice(0, -1);
    if (display.value === "") display.value = "0";
}

// Realizar la operación matemática
function calculate() {
    try {
        // eval toma el texto (ej: "5+5") y lo resuelve
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}

