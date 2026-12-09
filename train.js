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


//Task 2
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


function checkContent(soz1, soz2) {
  return soz1.split("").sort().join("") === soz2.split("").sort().join("");
}

console.log(checkContent("hellomit", "llmtieoh"));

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