"use strict";
let buah = ["salah, pisang, pepaya, buah naga, kesemek"];
console.log(buah[0]); // Output: "salak"
console.log(buah[1]); // Output: "pisang"
console.log(buah[2]); // Output: "pepaya"
console.log(buah[3]); // Output: "buah naga"
console.log(buah[4]); // Output: "kesemek"
buah.unshift("jambu biji");
console.log("setelah tambah jambu biji:", buah);
buah.pop();
console.log("setelah hapus elemen terakhir:", buah);
let buahbaru = buah.slice(1, 4);
console.log("Array baru:", buahbaru);
