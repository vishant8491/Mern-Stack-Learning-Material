// Patterns



// Star Patterns



// ***** 
// *****
// *****
// *****
// *****

// for(let i = 1; i<=5; i++){
//     for(let j = 1; j<=5; j++){
//         process.stdout.write("*");
//     }
//     console.log();
// }




// 11111
// 22222
// 33333
// 44444
// 55555

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${i}`)
//     }
//     console.log();
// }




// 12345
// 12345
// 12345
// 12345
// 12345

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${j}`);
//     }
//     console.log();
// }




// AAAAA
// BBBBB
// CCCCC
// DDDDD
// EEEEE

// for(let i = 1; i<=5; i++){
//     for(let j = 1; j<=5; j++){
//         process.stdout.write(`${String.fromCharCode(i+64)}`);
//     }
//     console.log();
// }




// ABCDE
// ABCDE
// ABCDE
// ABCDE
// ABCDE

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${String.fromCharCode(j + 64)}`);
//     }
//     console.log();
// }




// aaaaa
// bbbbb
// ccccc
// ddddd
// eeeee

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${String.fromCharCode(i + 96)}`);
//     }
//     console.log();
// }




// abcde
// abcde
// abcde
// abcde
// abcde

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${String.fromCharCode(j + 96)}`);
//     }
//     console.log();
// }




// 11111
// 00000
// 11111
// 00000
// 11111

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${i % 2}`);
//     }
//     console.log();
// }




// 10101
// 10101
// 10101
// 10101
// 10101

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${j % 2}`);
//     }
//     console.log();
// }





// 1B3D5
// 1B3D5
// 1B3D5
// 1B3D5
// 1B3D5

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         process.stdout.write(`${j%2==0?String.fromCharCode(j+64):j}`);
//     }
//     console.log();
// }





// 1
// 22
// 333
// 4444
// 55555

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${i}`);
//     }
//     console.log();
// }





// 1
// 12
// 123
// 1234
// 12345

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${j}`);
//     }
//     console.log();
// }





// 1
// 23
// 345
// 4567
// 56789

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${i + j - 1}`);
//     }
//     console.log();
// }




// A
// BB
// CCC
// DDDD
// EEEEE

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${String.fromCharCode(i + 64)}`);
//     }
//     console.log();
// }




// A
// AB
// ABC
// ABCD
// ABCDE

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${String.fromCharCode(j + 64)}`);
//     }
//     console.log();
// }




// A
// BC
// CDE
// DEFG
// EFGHI

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${String.fromCharCode(i + j + 63)}`);
//     }
//     console.log();
// }




// *
// **
// ***
// ****
// *****

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`*`);
//     }
//     console.log();
// }





// *****
// ****
// ***
// **
// *


// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 6 - i; j++) {
//         process.stdout.write(`*`);
//     }
//     console.log();
// }



//     *
//    **
//   ***
//  ****
// *****


// for (let i = 1; i <= 5; i++) {
//     for (let k = 1; k <= 5 - i; k++) {
//         process.stdout.write(" ");
//     }
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write("*");
//     }
//     console.log();
// }




//     *
//    ***
//   *****
//  *******
// *********
//  *******
//   *****
//    ***
//     *


// for (let i = 1; i <= 5; i++) {
//     for (let k = 1; k <= 5 - i; k++) {
//         process.stdout.write(" ");
//     }
//     for (let j = 1; j <= i * 2 - 1; j++) {
//         process.stdout.write("*");
//     }
//     console.log();
// }
// for (let i = 1; i <= 4; i++) {
//     for (let k = 1; k <= i; k++) {
//         process.stdout.write(" ");
//     }
//     for (let j = 1; j <= (4 - i + 1) * 2 - 1; j++) {
//         process.stdout.write("*");
//     }
//     console.log();
// }





//     *
//    ***
//   *****
//  *******
// *********



// for (let i = 1; i <= 5; i++) {
//     for (let k = 1; k <= 5 - i; k++) {
//         process.stdout.write(" ");
//     }
//     for (let j = 1; j <= i * 2 - 1; j++) {
//         process.stdout.write("*");
//     }
//     console.log();
// }




// 1
// 00
// 111
// 0000
// 11111

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${i % 2}`);
//     }
//     console.log();
// };




// 1
// 10
// 101
// 1010
// 10101


// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${j % 2}`);
//     }
//     console.log();
// };




// 1
// 01
// 010
// 1010
// 10101

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         process.stdout.write(`${(i + j - 1) % 2}`);
//     }
//     console.log();
// };