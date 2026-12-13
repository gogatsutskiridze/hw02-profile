//მოკლე პროფილის ბარათი ჩემსშესახებ
const fullName="გოგა ცუცქირიძე";
const city="თბილისი";
let age=24;
let completedLectures=2;
let isStudent=true;
//კოდში მოგვვიანებით ვცვლით let ცვლადებს 
completedLectures+=1;
isStudent=true;
console.log(`=== პროფილის ბარათი ===
სახელი: ${fullName}
ქალაქი: ${city}
ასაკი: ${age}
გავლილი ლექციები: ${completedLectures}
სტუდენტი: ${isStudent}`);

console.log("--- ტიპები (typeof) ---");
console.log("fullName:", typeof fullName);
console.log("age:", typeof age);
console.log("isStudent:", typeof isStudent);
