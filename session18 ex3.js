let list = [
    { title: "Xin việc ở Google", done: true },
    { title: "Mua biệt thự", done: true },
    { title: "Cưới vợ", done: false },
    { title: "Mua xe hơi", done: false },
    { title: "Sinh con", done: false },
    { title: "Đi du lịch vòng quanh thế giới", done: false }
];

function render() {
    const area = document.getElementById("todoList");
    area.innerHTML = "";

    list.forEach((item, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span class="check" onclick="toggle(${index})">✔</span>
            <span class="${item.done ? 'completed' : ''}">${item.title}</span>
            <span class="delete-btn" onclick="removeItem(${index})">X</span>
        `;

        if (item.done) {
            li.style.background = "#888";
            li.style.color = "white";
        }

        area.appendChild(li);
    });
}

function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();

    if (text === "") return;

    list.push({ title: text, done: false });
    input.value = "";
    render();
}

function toggle(i) {
    list[i].done = !list[i].done;
    render();
}

function removeItem(i) {
    list.splice(i, 1);
    render();
}

render();
