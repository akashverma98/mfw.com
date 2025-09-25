// let students = [
//   {
//     name: "AK",
//     phone: "123",
//     marks: "90%"
//   },
//   {
//     name: "AKA",
//     phone: "1234",
//     marks: "80%"
//   },
//   {
//     name: "AK",
//     phone: "123",
//     marks: "90%"
//   }
// ];

// console.log("Student 1:", students[0]);
// console.log("\nStudent 2:", students[1]);
// console.log("\nStudent 3:", students[2]);
// console.log("\nAll Students:", students);

// {
//   const a=2010;
//   console.log(a);
//   console.log(typeof a);
// }

// {

//   const student = {
//     name: "Akash",
//     age: 21
//   };
//   student.age = 22;         // property change ✅
//   student.city = "Delhi";   // new property add ✅

//   console.log(student);
// }
// // { name: 'Akash', age: 22, city: 'Delhi' }


// {

//   const dictionary = {
//     "JavaScript": "A programming language used for web development.",
//     "HTML": "Standard markup language for creating web pages.",
//     "CSS": "Style sheet language used to describe the look of a webpage.",
//     "Node.js": "JavaScript runtime environment used on the server side.",
//     "React": "A JavaScript library for building user interfaces."
//   };


//   for (let word in dictionary) {
//     console.log(word + " ➝  " + dictionary[word] + "\n");
//   }
// }


// const dictionary = {

//   JavaScript: "A programming language used for web development.",
//   HTML: "Standard markup language for creating web pages.",
//   CSS: "Style sheet language used to describe the look of a webpage.",
//   NodeJS: "JavaScript runtime environment used on the server side.",
//   React: "A JavaScript library for building user interfaces."
// };

// console.log(dictionary);

// let a = 2;
// let b=20;

// let c = (a+b)+(a-b)+(a*b)+(a/b)+(a**a);
// if (c !== 250) {
//   console.log("The value of c is over then 250" + " : " +"output value " , c);
// } else {
//   console.log("value of c is : ",c);
// }


// {
//   let a = 8, b = 8;
//   for (let i = 0; i < 10; i++) {
//     console.log("the value of a is", (a + i));
//     if (a === b) {
//       console.log("Value matched with each other");
//     } else {
//       console.log("Not matched");
//     }

//   }
// }

// {
//   let a = 1, b = 1;
//   for (let i = 0; i < 10; i++) {
//     console.log("the value of a is", (a + i));

//     if (a === b) {
//       console.log("Value matched with each other");
//       break;
//     } else {
//       console.log("Not matched");
//     }
//   }
// }
// {

//   let obj = {
//     name: "Akash",
//     age: 16,
//     city: "Delhi"
//   };
//   obj.age="20";
//   obj.role="Programmer"
//   if (obj.age <=18 ) {
//     console.log("Your can't participate");
//   } else {
//     console.log("Your can participate");
//   }
//   // console.log("Here's Employee details")
//   for (const key in obj) {
//     const element = obj[key];
//     console.log(key, ":", element);
//   }
// }

// {
//   let obj = {
//     name: "Akash",
//     age: 17,
//     city: "Delhi",

//   };

//   // obj.age = 20;
//   // obj.role = "Programmer";

//   if (obj.age < 18) {
//     console.log("You can't participate");
//   }

//   if (obj.age >= 18) {
//     console.log("You can participate");
//     console.log("Here's Employee details:");
//     for (const key in obj) {
//       console.log(key, ":", obj[key]);
//     }
//   }
// }

// {
//   function add(a, b) {
//     return a, b;
//   }

//   add = (22 + 2);
//   if ( add > 10) {
//     console.log("Greater then 10 ",add)
//   } else {
//     console.log("Less then 10",add);
//   }
// }

// let a={
//   name: "Abc",
//   role: "Programmer",
//   salary: 1000
// };
// a.city= "delhi";
// for (let key in a) {
//     console.log(key , ":" , a[key]);
// }

// let first_name = "Akash";
// let last_name = "Verma";
// console.log(`My first name is ${first_name} and last name is ${last_name}`);
// console.log((first_name.toLocaleUpperCase() +" "+ last_name.toLowerCase()) +" \nThe total length of first and last name is : " + (first_name.length + last_name.length));


/* 
+-+-+-+--+-+-+-+-+-+-+-+-
-----PROBLEMS SOLVED-----
-+-+-+-+-+-+-+-+-+-+-+-+-


-----------------------------
-----Variables & Strings-----
-----------------------------
1.Declare two variables firstName and lastName, and print "Hello, FirstName LastName!".
{
    let first_name = "ABC";
    let last_name = "CBA";
    console.log("Hello", first_name +" " + last_name);
}

2.Store your age in a variable and print "I am X years old".
{
    let age = 26;
    console.log("i am " + age + " years old");
}

3.Convert a string "javascript" to uppercase.
{
    let js = "javascript";
    console.log(js.toUpperCase());
}


-----------------------------
-----Numbers & Operators-----
-----------------------------
1.Write a program to add, subtract, multiply, and divide two numbers.
{
    let a = 2, b = 2;
    
    console.log("Add", a + b);
    console.log("Subtract", a - b);
    console.log("Multiply", a * b);
    console.log("Divide", a / b);
}

2.Find the remainder when 17 is divided by 5.
{
    let a = 17, b = 5, result;
    result = a % b;
    console.log("Remainder ", result);
}

3.Swap the values of two variables without using a third variable.
{
    let a = 10;
    let b = 20;
    
    a = a + b; 
    b = a - b;
    a = a - b;
    
    console.log("a =", a, "\nb =", b); 
}


------------------------------
-----Conditions (if/else)-----
------------------------------
1.Check if a number is even or odd.
{
    let a = 9;
    
    if (a % 2 === 0) {
        console.log("Entered values is odd :",a);
    } else {
        console.log("Entered values is even :",a);
    }
}

2.Find the largest of three numbers.
{
    let a = 1, b = 3, c = 3;
    
    if (a > b && a > c) {
        console.log("A is the biggest");
    } else if (b > a && b > c) {
        console.log("B is the biggest");
    } else if (c > a && c > b) {
        console.log("C is the biggest");
    } else {
        console.log("Two or more numbers are equal");
    }
}
3.Write a program that checks if a person is eligible to vote (age ≥ 18).
{
    let age = 17.5;
    let grace = 0.5; // optional

    let valid_age = (age + grace);

    if (valid_age >= 18) {
        console.log("You are eligible for VOTE | Your age is :", valid_age);
    } else {
        console.log("You are not eligible for VOTE | Your age is :", valid_age);
    }
}


---------------
-----Loops-----
---------------
1.Print numbers from 1 to 10 using a for loop.
{
    for (let i = 1; i <= 10; i++) {
        console.log(i)
    }
}

2.Print the multiplication table of 5.
{
    for (let i = 1; i <= 10; i++) {
        console.log(`5 x ${i} = ${5 * i}`);
    }
}

3.Find the sum of numbers from 1 to 100.
{
    let sum = 0;
    
    for (let i = 1; i <= 100; i++) {
        sum += i;   // same as sum = sum + i
    }
    
    console.log("The sum of 1 to 100 is =", sum);
}


-------------------
-----Functions-----
-------------------

1.Write a function add(a, b) that returns their sum.
{
    function add(a , b) {
        return a + b;
    }

    add= (2 + 6);
    console.log(add);
}

2.Write a function that takes a number and returns true if it is prime, otherwise false.
{
function isPrime(num) {
    if (num <= 1) {
        return false;
    }
        for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false; 
        }
    }
    return true;
}

console.log(isPrime(2));
console.log(isPrime(4));
console.log(isPrime(17));
}

3.Write a function that reverses a string.
{
    function reverse_name(nm) {
        let name = "";
        
        for (let i = nm.length - 1; i >= 0; i--) {
            name += nm[i];
        }
        return name;
    }
    console.log(reverse_name("Akash"));
}

*/


// let arr = [1 , 2 , 3 , "hello world"];
// // arr.push("56")
// arr.pop([1, 3])
// // arr.unshift("20")
// // arr.shift()
// console.log(arr);


/*
----------------------------------
-----Beginner Array Questions-----
----------------------------------

1.Create an array of 5 numbers and print all elements.
{
let num = [1,2,3,4,5];
console.log(num);
}

02.Replace the 3rd element of an array with a new value.
{
let num = [1,2,3,4,5];

num[3] = 10;
console.log(num);
}

03.Find the length of an array.
{
let num = [1,2,3,4,5];
console.log(num.length);
}

04.Add an element at the end of an array.
{
let num = [1,2,3,4,5];

num.push("hello world");
console.log(num);
}

05.Remove the last element of an array.
{
let num = [1,2,3,4,5];

num.pop();
console.log(num);
}

06.Add an element at the beginning of an array.
{
let num = [1,2,3,4,5];

num.unshift("hello world");
console.log(num);
}

07.Remove the first element of an array.
{
let num = [1,2,3,4,5];

num.shift();
console.log(num);
}

08.Print all elements of an array using a for loop.
{
let num = [1,2,3,4,5];

for (let i = 0; i < num.length; i++) {
    const element = num[i];

    console.log(element);
}
}

09.Print all elements of an array using a for...of loop.
{
let num = [1,2,3,4,5];

for (const element of num) {
    console.log(element);
}
}

10.Check if a given element exists in an array.
{
let num = [1,2,3,4,5];

if (num.includes(5)) {
    console.log("Yes , Element is exist in a array");
}
else{
    console.log("No , Element is not exist in a array");
}
}

11.Reverse the elements of an array.
{
    function reverse_array(arr) {
        let reversed = [];
        
        for (let i = arr.length - 1; i >= 0; i--) {
            reversed.push(arr[i]);
            }
            
            return reversed;
            }
            
            let num = [11, 2, 3, 45, 6, 7];
            console.log(reverse_array(num));
            }
            
12.Sort an array of numbers.
{
    let num = [1 , 6, 10, 8, 9,5];
    
    console.log(num.sort((a , b) => a-b));// assending order
    console.log(num.sort((a , b) => b-a));// desending order
}

13.Join all elements of an array into a single string.
{
    let num = [1 ,2,3,4,5,6];
    
    console.log(num.join(" - "));
}

14.Find the first element of an array.
{
    let num = [1,2,3,4,5,6];
    
    console.log(num[0]);   
}

15.Find the last element of an array.
{
    let num = [1,2,3,4,5,6];
    console.log(num[num.length -1]);   
    console.log(num.at(-1)); // Another way use "AT" element
}

16.Create an array of your 5 favorite movies.
{    
    let favmov = ["Mov1","Mov2","Mov3","Mov4","Mov5"];
    console.log(favmov);
}

17.Create an array of fruits and print only the 2nd and 4th fruit.
{
    let fruits = ["fruit1","fruit2","fruit3","fruit4","fruit5","fruit6"];
    console.log(fruits[1] + " - " +fruits[3]);
}

18.Store marks of 5 students in an array and print the total.
{
let marks = [55 , 80, 90, 33 ,75];
let total = 0;

for (let i = 0; i < marks.length; i++) {
    total += marks[i]; 
}
console.log(total);
}

19.Create an array of 10 numbers and print only even numbers.
{
    
    let number = [11, 22, 33, 44, 55, 66, 77, 88, 99, 100];
    
    for (const num of number) {
        
        if (num % 2 === 0) {
            console.log("even",num)
        }
    }   
}

20.Create an array of 10 numbers and print only odd numbers.
{   
    let number = [11, 22, 33, 44, 55, 66, 77, 88, 99, 100];
    
    for (const num of number) {
        
        if (num % 2 !== 0) {
            console.log("odd",num)
        }
    }   
}
*/

