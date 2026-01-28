let book = prompt("Vui lòng nhập tên sách");
let author = prompt("Vui lòng nhập tên tác giả");
let publish = prompt("Vui lòng nhập năm xuất bản");
let price = prompt("Vui lòng nhập giá tiền cuốn sách");
let amout = prompt("Vui lòng nhập số lượng nhập kho");

book=book.trim().toUpperCase();

author=author.toUpperCase();

let randomNum = Math.floor(Math.random()*1000)+1;
let firstName = author.slice(0,3);

let bookId = `${firstName}`+`${publish}-`+ `${randomNum}`;
let currentYear = 2026;
let ageBook = currentYear - publish;

let sumIn = price * amout;

console.log("--- PHIẾU NHẬP KHO ---");
console.log(`Mã sách: ${bookId}`);
console.log(`Tên sách: ${book}`);
console.log(`Tác giả: ${author}`);
console.log(`Năm xuất bản: ${publish}`);
console.log(`Tuổi sách: ${ageBook}`);
console.log(`Tổng giá trị: ${sumIn}`);
console.log(`Ngăn kệ gợi ý: Kệ số ${Math.floor(Math.random()*10)+1}`);