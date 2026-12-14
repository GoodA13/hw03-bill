// bill.js - split the bill between friends.
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
// each share here.
const eachShare = (bill - leftover) / friends;
console.log(eachShare);
// შემოწმება ლუწ-კენტობაზე
const isFriendsEven = (friends % 2) === 0;
console.log(isFriendsEven);
// პირობების გაერთიანება
const canPay = (wallet >= eachShare) && (bill > 0);
console.log(canPay);
console.log(Number("ten"));
//აჩვენებს NaN რადგან სიტყვა ten ვერ გარდაიქმნება რიცხვად