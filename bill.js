// bill.js - split the restaurant bill and run checks

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert bill text to a number
const bill = Number(billText);

// Remainder and whole share per friend
const leftover = bill % friends;
const share = (bill - leftover) / friends;

// Even or odd check with %
const evenFriends = friends % 2 === 0;

// Strict equality checks  
const noLeftover = leftover === 0;
const shareIs21 = share === 21;

// Logical && check: enough in wallet for one share and bill > 0
const canPay = wallet >= share && bill > 0;

console.log(`ანგარიში: ${bill}`);
console.log(`მეგობრები: ${friends}`);
console.log(`წილი: ${share}`);
console.log(`ნაშთი: ${leftover}`);
console.log(`ლუწია მეგობრების რაოდენობა?: ${evenFriends}`);
console.log(`ნაშთის გარეშე იყოფა?: ${noLeftover}`);
console.log(`წილი 21-ია?: ${shareIs21}`);
console.log(`გადახდა შესაძლებელია?: ${canPay}`);

// Number("ten") returns NaN because "ten" is not a valid number
const badNum = Number("ten");
console.log(`Number("ten"):`, badNum);