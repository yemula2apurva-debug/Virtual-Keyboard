
const keyboard = document.getElementById("keyboard");
const textArea = document.getElementById("textArea");
const clearBtn = document.getElementById("clearBtn");

const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");

const rows = [
    ["1","2","3","4","5","6","7","8","9","0"],
    ["Q","W","E","R","T","Y","U","I","O","P"],
    ["A","S","D","F","G","H","J","K","L"],
    ["Z","X","C","V","B","N","M"],
    ["SPACE","BACKSPACE","ENTER","CLEAR"]
];

function createKeyboard() {
    rows.forEach(row => {
        const rowDiv = document.createElement("div");
        rowDiv.className = "key-row";

        row.forEach(key => {
            const button = document.createElement("button");

            button.className = "key";

            if (["SPACE", "BACKSPACE", "ENTER", "CLEAR"].includes(key)) {
                button.classList.add("wide");
            }

            if (key === "SPACE") {
                button.classList.add("space");
                button.textContent = "Space";
            } else {
                button.textContent = key;
            }

            button.addEventListener("click", () => {
                handleKey(key);
                button.classList.add("active");

                setTimeout(() => {
                    button.classList.remove("active");
                }, 150);
            });

            rowDiv.appendChild(button);
        });

        keyboard.appendChild(rowDiv);
    });
}

function handleKey(key) {
    const start = textArea.selectionStart;
    const end = textArea.selectionEnd;
    const value = textArea.value;

    let newValue = value;
    let cursor = start;

    if (key === "SPACE") {
        newValue = value.slice(0, start) + " " + value.slice(end);
        cursor = start + 1;
    }
    else if (key === "ENTER") {
        newValue = value.slice(0, start) + "\n" + value.slice(end);
        cursor = start + 1;
    }
    else if (key === "BACKSPACE") {
        if (start !== end) {
            newValue = value.slice(0, start) + value.slice(end);
        } else if (start > 0) {
            newValue = value.slice(0, start - 1) + value.slice(end);
            cursor = start - 1;
        }
    }
    else if (key === "CLEAR") {
        newValue = "";
        cursor = 0;
    }
    else {
        newValue = value.slice(0, start) + key.toLowerCase() + value.slice(end);
        cursor = start + key.length;
    }

    textArea.value = newValue;
    textArea.focus();
    textArea.setSelectionRange(cursor, cursor);

    updateStats();
}

function updateStats() {
    const text = textArea.value;

    charCount.textContent = text.length;

    const words = text.trim().split(/\s+/).filter(Boolean);

    wordCount.textContent = words.length;
}

textArea.addEventListener("input", updateStats);

clearBtn.addEventListener("click", () => {
    textArea.value = "";
    updateStats();
    textArea.focus();
});

createKeyboard();
