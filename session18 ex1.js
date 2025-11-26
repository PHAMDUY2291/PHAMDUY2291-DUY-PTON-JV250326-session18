//Bài 1
let person = {
    name: "Nguyễn Văn B",
    age: 25,
    address: "Hà Nội",
    phone: "0123456789"
};

document.getElementById("bai1").textContent =
    "Tên: " + person.name + "\n" +
    "Tuổi: " + person.age + "\n" +
    "Địa chỉ: " + person.address + "\n" +
    "SĐT: " + person.phone;


//Bài 2 
let newStudent = {
    id: 1,
    name: "Nguyễn Văn C",
    gender: "nam",
    age: 20,
    mark: 8
};

let students = [];
students.push(newStudent);

document.getElementById("bai2").textContent =
    "ID: " + newStudent.id + "\n" +
    "Tên: " + newStudent.name + "\n" +
    "Giới tính: " + newStudent.gender + "\n" +
    "Tuổi: " + newStudent.age + "\n" +
    "Điểm: " + newStudent.mark;


//Bài 3
let maxStudent = students[0]; 

document.getElementById("bai3").textContent =
    "ID: " + maxStudent.id + "\n" +
    "Tên: " + maxStudent.name + "\n" +
    "Giới tính: " + maxStudent.gender + "\n" +
    "Tuổi: " + maxStudent.age + "\n" +
    "Điểm: " + maxStudent.mark;
