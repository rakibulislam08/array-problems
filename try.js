// শুধু জোড় সংখ্যাগুলো নতুন একটি array-তে রাখো।
// [12, 5, 8, 7, 20, 33]
// Output:
// [12, 8, 20]
const numbers = [12, 5, 8, 7, 20, 33];

const evenNum = [];

for (const num of numbers) {
    if (num % 2 === 0){
        evenNum.push(num)
    }
}
console.log(evenNum);

