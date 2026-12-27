
const display = document.getElementById("display");
const previous = document.getElementById("previous");

let first = null;
let operator = null;
let reset = false;

document.querySelector(".buttons").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const v = btn.dataset.value;
    const a = btn.dataset.action;

    if (a === "clear") {
        display.value = "0";
        previous.textContent = "";
        first = operator = null;
        reset = false;
    }

    else if (a === "delete") {
        display.value = display.value.slice(0, -1) || "0";
    }

    else if (a === "calculate") {
        if (operator === null || first === null) return;

        let b = Number(display.value);
        let r = operator === "+" ? first + b :
                operator === "-" ? first - b :
                operator === "*" ? first * b :
                operator === "/" ? first / b :
                first % b;

        previous.textContent = `${first} ${operator} ${b} =`;
        display.value = Number.isFinite(r)
            ? String(Number(r.toPrecision(12))) : "Error";

        first = operator = null;
        reset = true;
    }

    else if (v !== undefined) {
        if (display.value === "Error") display.value = "0";

        if (["+", "-", "*", "/", "%"].includes(v)) {
            first = Number(display.value);
            operator = v;
            reset = true;
        }

        else {
            if (reset) {
                display.value = "0";
                reset = false;
            }

            if (v === "." && display.value.includes(".")) return;

            display.value = display.value === "0" && v !== "."
                ? v : display.value + v;
        }
    }
});
