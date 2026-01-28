let nameBook = prompt(`Vui lòng nhập tên sách`);
let serialNum = prompt(`Nhập số thứ tự của sách`);

nameBook = nameBook.trim().toUpperCase();
let codeBook = "LIB-" + `${nameBook}-` + `${serialNum}`;

console.log(`Tên sách: ${nameBook}`);
console.log(`Mã sách là: ${codeBook}`);