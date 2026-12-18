const howManyLetters = (letter, word) => {
let count = 0
 for (let i = 0; i < word.length; i++) {
 if (word[i] === letter) {
  count++;
 }
    }
    return count;
}

console.log(howManyLetters("r", "programming")); 


//Task B
function countNumbers(str) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] >= "0" && str[i] <= "9") {
            count++;
        }
    }
    return count;
}
console.log(countNumbers("s0ft7ware1eng1neer9")); 

// TASK C
function checkContent(soz1, soz2) {
  return soz1.split("").sort().join("") === soz2.split("").sort().join("");
}

console.log(checkContent("hellomit", "llmtieoh"));


// TASK D

const moment = require('moment')

class Shop {
  constructor(non, sut, tarvuz) {
    this.non = non
    this.sut = sut
    this.tarvuz = tarvuz
  }

  qoldiq() {
    const vaqt = moment().format('HH:mm')
    const natija = `Hozir ${vaqt} da ${this.non} ta non, ${this.sut} ta sut va ${this.tarvuz} ta tarvuz mavjud!`
    return natija
  }

  qabul(mahsulot, soni) {
    const vaqt = moment().format('HH:mm')

    if (mahsulot === 'non') {
      this.non += soni
      console.log(`Hozir ${vaqt} da ${soni} ta non qabul qilindi!`)
    } else if (mahsulot === 'sut') {
      this.sut += soni
      console.log(`Hozir ${vaqt} da ${soni} ta sut qabul qilindi!`)
    } else if (mahsulot === 'tarvuz') {
      this.tarvuz += soni
      console.log(`Hozir ${vaqt} da ${soni} ta tarvuz qabul qilindi!`)
    } else {
      console.log(`Hozir ${vaqt} da bunday mahsulot qabul qilinmaydi!`)
    }
  }

  sotish(mahsulot, soni) {
    const vaqt = moment().format('HH:mm')

    if (mahsulot === 'non') {
      if (this.non >= soni) {
        this.non -= soni
        console.log(`Hozir ${vaqt} da ${soni} ta non sotildi!`)
      } else {
        console.log(`Hozir ${vaqt} da do'konda yetarli non yo'q (bori: ${this.non} ta)`)
      }
    } else if (mahsulot === 'sut') {
      if (this.sut >= soni) {
        this.sut -= soni
        console.log(`Hozir ${vaqt} da ${soni} ta sut sotildi!`)
      } else {
        console.log(`Hozir ${vaqt} da do'konda yetarli sut yo'q (bori: ${this.sut} ta)`)
      }
    } else if (mahsulot === 'tarvuz') {
      if (this.tarvuz >= soni) {
        this.tarvuz -= soni
        console.log(`Hozir ${vaqt} da ${soni} ta tarvuz sotildi!`)
      } else {
        console.log(`Hozir ${vaqt} da do'konda yetarli tarvuz yo'q (bori: ${this.tarvuz} ta)`)
      }
    } else {
      console.log(`Hozir ${vaqt} da bunday mahsulot mavjud emas!`)
    }
  }
}

const shop = new Shop(4, 5, 2)

console.log(shop.qoldiq())
shop.sotish('non', 3)
shop.qabul('tarvuz', 4)
console.log(shop.qoldiq())

const getReverse = (Software_Engineer) => {
return Software_Engineer.split("")
.reverse()
.join("")}
console.log(getReverse("Software_Engineer"));


function findDoublers(word) {
for (let i = 0; i < word.length; i++) {
for (let j = i + 1; j < word.length; j++) {
if (word[i] === word[j]) {
return true;
            }
        }
    }
    return false;
}

console.log(findDoublers("Dasturlash"));
console.log(findDoublers("Studying")); 

function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("banana"))



// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];

// //CALLBACK functions
// function maslahatBering(a, callback) {
//     if(typeof a !== 'number') callback("insert number", null) 
//     else if(a <= 20) callback(null, list[0]);
//     else if(a > 20 && a<= 30) callback(null, list[1]);
//     else if(a > 30 && a<= 40) callback(null, list[2]);
//     else if(a > 40 && a<= 50) callback(null, list[3]);
//     else if(a > 50 && a<= 60) callback(null, list[4]);
//     else {
//         setInterval(function () {
//         callback(null, list[5]);
//     }, 1000);
// }
// }
// console.log('passed here 0')
// maslahatBering(70, (err, data) => {
//     if(err) console.log('ERROR:', err);
//     console.log('javob:', data)
// })
// console.log('passed here 1')


// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];




//ASYNC function
// async function maslahatBering(a) {
//     if(typeof a !== 'number') throw new Error("insert number", null) 
//     else if(a <= 20) return list[0];
//     else if(a > 20 && a<= 30) return list[1];
//     else if(a > 30 && a<= 40) return list[2];
//     else if(a > 40 && a<= 50) return list[3];
//     else if(a > 50 && a<= 60) return list[4];
//     else { 
//         return new Promise((resolve, reject) => {
//             setInterval(() => {
//             resolve(list[5]);
//             }, 1000); 
// }
// )}
// }

// CALL VIA then/catch
// sync fucntionlar toliq ishga tushirilgandan keyingina async filellar ishlay boshlaydi
// console.log('passed here 0')
// maslahatBering(22)
// .then(data => {
//     console.log('javob:', data);
// }).catch(err => {
//     console.log('ERROR:', err)
// });
// console.log('passed here 1')

// CALL VIA async/await
// async function run() {
// let javob = await maslahatBering(65);
// console.log("Answer:", javob);
// javob = await maslahatBering(36);
// console.log("Answer:", javob);
// javob = await maslahatBering(49);
// console.log("Answer:", javob);
// javob = await maslahatBering(58);
// console.log("Answer:", javob);
// javob = await maslahatBering(62);
// console.log("Answer:", javob);
// }
// run();