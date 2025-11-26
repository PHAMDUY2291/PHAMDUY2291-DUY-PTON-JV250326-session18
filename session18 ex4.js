const display = document.getElementById("display");
const keysArea = document.getElementById("keys");

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// TEXT
letters.forEach(char => {
    const btn = document.createElement("div");
    btn.className = "key";
    btn.innerText = char;

    btn.onclick = () => {
        display.value += char;
    };

    keysArea.appendChild(btn);
});

// DELETE
const deleteBtn = document.createElement("div");
deleteBtn.className = "key delete";
deleteBtn.innerText = "Xóa";

deleteBtn.onclick = () => {
    display.value = display.value.slice(0, -1);
};

keysArea.appendChild(deleteBtn);
