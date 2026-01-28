let nameBook = prompt(`Vui lòng nhập tên sách`);
let dayPulish = prompt(`Vui lòng nhập năm xuất bản của sách`);
let currentYear = 2024;
let ageBook = currentYear - Number(dayPulish);

console.log(`Sách:${nameBook} `);
console.log(`Năm xuất bản: ${dayPulish}`);
console.log(`Tuổi sách:${ageBook} năm`);