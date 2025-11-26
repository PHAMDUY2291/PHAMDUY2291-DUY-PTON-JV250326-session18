 //BÀI 1
 function showResult() {
    let products = [
        { id: 1, name: 'Milk', count: 100 },
        { id: 2, name: 'Orange', count: 100 },
        { id: 3, name: 'Butter', count: 100 }
    ];

    let result = "";

    // 1.1
    products.push({ id: 4, name: "Sugar", count: 50 });
    result += "1. Thêm sản phẩm mới:\n" + JSON.stringify(products, null, 2) + "\n\n";

    // 1.2
    products = products.filter(p => p.id !== 2);
    result += "2. Sau khi xóa id = 2:\n" + JSON.stringify(products, null, 2) + "\n\n";

    // 1.3
    let item3 = products.find(p => p.id === 3);
    if (item3) item3.count = 0;
    result += "3. Cập nhật id = 3 (count = 0):\n" + JSON.stringify(products, null, 2) + "\n\n";

    // 1.4
    let keyword = "Butter";
    let found = products.filter(p => p.name.includes(keyword));

    if (found.length > 0) {
        result += `4. Tìm thấy "${keyword}":\n` + JSON.stringify(found, null, 2);
    } else {
        result += "4. Không có dữ liệu bạn tìm kiếm";
    }

    // iN
    document.getElementById("result").textContent = result;
}
// BÀI 2
let courses = [
    { name: "HTML", complete: false },
    { name: "CSS", complete: false },
    { name: "Basic of javascript", complete: false },
    { name: "Node package Manager (npm)", complete: false },
    { name: "Git", complete: false }
];

function printCourses() {
    let text = "";
    for (let i = 0; i < courses.length; i++) {
        text += `${i + 1}. ${courses[i].name}\n`;
        text += `Complete: ${courses[i].complete}\n\n`;
    }
    return text;
}

function run() {
    let cmd = document.getElementById("command").value.toUpperCase();
    let output = "";

    if (cmd === "C") {
        let newName = prompt("Nhập tên khóa học mới:");
        let newStatus = prompt("Hoàn thành chưa? (true/false)");

        courses.push({
            name: newName,
            complete: newStatus === "true"
        });

        output = printCourses();
    }

    else if (cmd === "R") {
        output = printCourses();
    }

    else if (cmd === "U") {
        let index = prompt("Nhập vị trí (1 - n) muốn update:") - 1;

        if (courses[index]) {
            let newName = prompt("Tên mới:");
            let newStatus = prompt("Hoàn thành? (true/false)");

            courses[index].name = newName;
            courses[index].complete = newStatus === "true";
        } else {
            output = "Sai vị trí!";
        }

        output = printCourses();
    }

    else if (cmd === "D") {
        let index = prompt("Nhập vị trí (1 - n) muốn xóa:") - 1;

        if (courses[index]) {
            courses.splice(index, 1);
            output = printCourses();
        } else {
            output = "Sai vị trí!";
        }
    }

    else if (cmd === "E") {
        output = "Cảm ơn bạn đã đến với Rikkei Academy";
    }

    else {
        output = "Lệnh không hợp lệ! Hãy nhập C / R / U / D / E";
    }

    document.getElementById("output").textContent = output;
}
