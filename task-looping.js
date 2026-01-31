// task - 1 
// Write a JavaScript code to reverse the array colors without using the reverse method.
// Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']
// Output:
// ['orange', 'yellow', 'green', 'blue', 'red']


// **************************first type  use a unshift*********************
// const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

// const revers_colors = [];

// for(const color of colors ){
//     // console.log(color);
//     revers_colors.unshift(color)

// }
// console.log(revers_colors);

// *****************second type 
// const colors = ['red', 'blue', 'green', 'yellow', 'orange'];

// const rev_colors = [];
// for (let i = colors.length - 1; i >= 0; i--) {
//     console.log(colors[i]);

// }

// ******************************* Task -2 ***********************************************

// Write a JavaScript code to get the even numbers from an array using any looping technique.
// Input: const numbers = [12, 98, 5, 41, 23, 78, 46];
// Output:
// [12, 98, 76, 46]
// ******************************

// const numbers = [12, 98, 5, 41, 23, 78, 46];
// const even = [];
// for(i= 0; i< numbers.length;i++){
    // if(numbers[i]%2 ==0){
    //     even.push(numbers[i])
    // }

    // console.log(numbers);
// }


// console.log(even);


// task 3 
// Use a for...of loop to concatenate all the elements of an array into a single string.
// Input: var numbers = ['Tom', 'Tim', 'Tin', 'Tik']
// Output:
// 'TomTimTinTik'

// var numbers = ['Tom', 'Tim', 'Tin', 'Tik'];
 
// // console.log(numbers.join(""));
// var string ='';
// for(var num of numbers){
//    string += num;
// }
// console.log(string);
// task 4
// Reverse the words of a sentence. Only the position of the word will be reversed. check out the output
// Input: const statement = 'I am a hard working person'
// Output:
// 'person working hard a am I'

// const statements = 'I am a hard working person';
// // const sentence = statements.split("").reverse().join('');
// const sentence ='';
// for(const statement of statements){
//     const sentence = statements.reverse()
    
// }
// console.log(sentence);


let strings = 'I am a student from CCN-UST';

let letter = 0;

for(let string of strings){
    // console.log(string);
    const revers= string.split("").reverse().join();
    console.log(revers);
    
    
}

