


const input = document.querySelector(".input");
const buttons = document.querySelectorAll(".btn");
const preview = document.querySelector(".preview");
const savedTheme = localStorage.getItem("theme");

const savedThemee = Number(localStorage.getItem("theme")) || 1;

document.body.classList.add(`theme${savedTheme}`);

let expression = "";

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;


        // AC
        if (value === "AC") {

            expression = "";
            input.value = "";
            showPreview()
            changeFontSize();
            keepRightSideVisible();
            fitDisplay()

            return;
        }


        // Delete
        if (value === "delete") {

            expression = expression.slice(0, -1);

            input.value = expression;
            showPreview()

            changeFontSize();
            keepRightSideVisible();
            fitDisplay()

            return;
        }


        // Theme
        if (value === "theme") {

            let currentThemee = Number(localStorage.getItem("theme")) || 1;

            currentThemee++;

            if (currentThemee > 5) {
                currentThemee = 1;
            }

            document.body.classList.remove(
                "theme1",
                "theme2",
                "theme3",
                "theme4",
                "theme5"
            );

            document.body.classList.add(`theme${currentThemee}`);

            localStorage.setItem("theme", currentThemee);

            return;
        }


        // Equal
        if (value === "=") {

            calculate();

            return;
        }


        // Operators
        if (["+", "-", "×", "÷"].includes(value)) {
            addOperator(value);
            return;
        }


        // Percentage
        if (value === "%") {

            if (expression !== "") {

                expression += "%";

                input.value = expression;

                showPreview()

                changeFontSize();
                keepRightSideVisible();
                fitDisplay()
            }

            return;
        }


        // Numbers and decimal
        expression += value;

        input.value = expression;

        showPreview()

        changeFontSize();
        keepRightSideVisible();
        fitDisplay()

    });

});


// Add operator
function addOperator(operator) {

    if (expression === "") {
        return;
    }

    const lastChar = expression.slice(-1);

    if (["+", "-", "×", "÷"].includes(lastChar)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;

    input.value = expression;
    
    showPreview()

    changeFontSize();
    keepRightSideVisible();
    fitDisplay()
}

// Calculate
function calculate() {
    if (expression === "") {
        return;
    }

    try {
        let calculation = expression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/%/g, "/100");

        const result = Function("return " + calculation)();

        if (!Number.isFinite(result)) {
            input.value = "Error";
            expression = "";
            return;
        }

        expression = String(result);
        input.value = result;

        preview.style.display = "none";

        changeFontSize();
        keepRightSideVisible();
        fitDisplay();

    } catch {
        input.value = "Error";
        expression = "";
    }
}


// Change display font size
function changeFontSize() {

    const length = input.value.length;


    if (length <= 7) {

        input.style.fontSize = "6rem";

    } else if (length <= 14) {

        input.style.fontSize = "3rem";

    } else if (length <= 21) {

        input.style.fontSize = "2rem";

    } else {

        input.style.fontSize = "1.8rem";

    }
}

function keepRightSideVisible() {
    input.scrollLeft = input.scrollWidth;
}


function fitDisplay() {

    let size = 6;

    input.style.fontSize = size + "rem";

    while (input.scrollWidth > input.clientWidth && size > 1.5) {
        size -= 0.1;
        input.style.fontSize = size + "rem";
    }
}

function showPreview() {
    if (!expression) {
        preview.textContent = "";
        return;
    }

    try {
        let calculation = expression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/%/g, "/100");

        const result = Function("return " + calculation)();

        if (Number.isFinite(result)) {
            preview.textContent = result;
        }

    } catch {
        preview.textContent = "";
    }
}

function checkIcons() {

    const icons = document.querySelectorAll(".fa-solid");

    icons.forEach((icon) => {

        const style = window.getComputedStyle(icon);

        if (
            style.fontFamily.includes("Font Awesome") === false ||
            icon.offsetWidth === 0
        ) {
            icon.style.display = "none";

            const fallback = icon.nextElementSibling;

            if (fallback) {
                fallback.style.display = "inline";
            }
        }

    });
}

window.addEventListener("load", checkIcons);