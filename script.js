// // DATA TYPES IN JS 
// /*
// 1. String is any character enclosed in a quotation marks either single or double or back-tick. eg:  "Hello World" 'Heloo' or backtick.

// 2. Numbers: Is any valid numberical character either integer (meaning whole numbers 1, 2, 3) or decimals (width point value) eg 20, 4.5, 90.

// 3. Arrays: This is a collection of data/items stored inside a square bracket []. Each item is comma seperated and the first item has index position of zero. The second has index postion of 1, and thereafter which is used to identify each item. Arrays can accomodate or accept any of the data type. eg ["name", 45, [array] (this is a nested array), true.]

// 4. Object is a key value pair data or item that stores data in a dictionary like format where you have a word, a key and its meaning (value). Each item is comma seperated and can also store any of the data types in JS. Object is created using the curly braces/brackets (or could be called blocks too.)
// Eg. (name: "deborah", gender: "male", class: 100 )

// 5. Boolean is a data type with just two values, true and false. This data type is mostly used for condtional statements, to check if something is true or false. 

// 6. Null: This is used for declaring or stating the presence of something without a value. The term exists but does not have a value. It is like basically creating an empty space. 

// 7. Undefined: This is a value given as a result of something that is not existing or that the program can not pass (cannot read or understand.)

// 8. Big hint and symbol are above beginners class. 

// VARIABLES
// A variable is just a container or box for storing value or values for future use. We can create a variable using the `let` or `const` keyword or fomerly `var`. Let allows you edit the content inside of it. Also let allows you create an empty box but const does not. Const is something like a constant and does not allow you edit the values. You can end with a number for a variable but cannot end with a number. 
// */

// //Assignment operator

// let box1 = "green"
// console.log () //method, because of the dot. 

// // repeat ()
// const box2 = "yellow ball"
// console.log(box2)

// let first_head, second_head, third_head 

// let friends = ["sam", "john", "larry"]
// //index pos =   0       1       2

// //example 
// let bio = {
//     name: "uthman",
//     gender: "male"
// }

// console.log(bio.gender);

// //Start with string, Day 2.

// /*
// ***********************
// lsson 15: MON 3/10/2025
// ***********************
// */

// // //+ working with string methods
// // let sentence = "This is my day at school"

// let words = "This is the class I missed."

// console.log (words.toUpperCase())
// console.log (words.toLowerCase())
// console.log (words.startsWith('day'))
// console.log (words.endsWith('she'))
// console.log (words.replace("class", "Lesson"))
// console.log (words.indexOf("she"))
// console.log(words.includes("subset of two values"))

// // //.. methods with strings
// console.log(sentence.toUpperCase())     // this turns the strings to upper-case
// console.log(sentence.toLowerCase())     // this turns the strings to lower-case
// console.log(sentence.startsWith("day")) // this 'll return true if the string starts with day else false
// console.log(sentence.endsWith("my"))   // this 'll return true if the string ends with day else false
// console.log(sentence.replace("school", "office"))   // it replaces the first occurance of school to office
// console.log(sentence.indexOf("my"))   // returns the index position of the sub-string
// console.log(sentence.includes("my"))   // returns true if 'my' is present in the sentence variable


// // //+ working with Array
// // let cart = ["apple", "shoe"]

// // let subjects = ["Math", "Physics"]
// console.log(subjects)

// // Adding an item to the end of an array

// // subjects.push ("Chemistry")
// console.log(subjects)
// // //* how to add an item to the end of an arry
// // cart.push("shirt")
// // cart.push("tie")

// // //* how to remove an item from the end of an arry
// // cart.pop()

// // Removing an item from the end of an array
// // subjects.pop ("Chemistry")
// console.log(subjects)

// // // Adding Matt to the array
// // people.push ("Matt")
// console.log (people)

// // // Removing James from the array. 
// // people.pop ("James")
// console.log(people)

// // // Removing Greg from the array. 
// // people.pop ("Greg")
// console.log(people)

// // // Adding my name to the front of the array 

// // people.unshift ("Dayo")
// console.log (people)

// // // Removing Mary from the array 

// // // Slicing: Copy of the array
// // let people_copy = people.slice (0,1)
// console.log (people)







// // // //* how to add an item to the start of an arry
// // // cart.unshift("books")

// // // Adding items to the start of an array 

// // subjects.unshift ("Government")
// console.log(subjects)
// // // //* how to remove an item from the start of an arry
// // // cart.shift()

// // subjects.shift("Government")
// console.log(subjects)
// // //* how to make a copy of an array
// // let cart_copy = cart.slice(0, 4) // start from index position of zero and end at 4 but not including 4

// // let subjects_copy = subjects.slice (0,1)
// console.log (subjects)

// // // //* how to make add or remove at any given position
// // // cart.splice()


// // let test = [ "a", "b", "c", "d", "e", "f"]
// // test.splice(6, 0, "g", "h")
// console.log(test);


// // let alphabets = ["ab", "ef", "sg", "rt"]
// // alphabets.splice (1, 2, "th", "ws")
// console.log (alphabets)
// // // //! Assignment in chat:


// // Assignment 

// // let people = ["Greg", "Mary", "Devon", "James"]
// console.log (people)


// Day skrr. 

// Creating an object, first of all.
let my_Bio = {
    name: "John Doe",
    gender: "Male",
    age: "30",
    married: false
}

// How to print a single item in an object. 
// console.log(my_Bio.age)

// How to add a new item to an object
my_Bio.profession = "Software Dev"
// console.log (my_Bio)

// how to remove an item in an object
delete (my_Bio.gender)
// console.log(my_Bio)

// How to update an item in an object, very similar to adding a new item to the pbject, but just change the key though, so they are not the same thing. 

my_Bio.married = true
// console.log(my_Bio)

// Loop time!

// We have for loop, while loop, do while loop. Syntax for each of them may change depending on the language. But loop is usually the same. 
// Loop for arrays. 
let animals = ["cat", "dog", "sheep", "mouse", "hamster"]

// This tells the total amount of items you have in a given whatever. Could be arrays, etc. 
// console.log (animals.length)

//wrong method of counting arrays.
console.log(animals[0]);
console.log(animals[1]);
console.log(animals[2]);
console.log(animals[3]);


// Ideal and betttttterrrr way.

for (let counter = 0; counter < animals.length; counter = counter + 1) {
    console.log(counter);
    // console.log(animals[counter]);
}



//Day skrr: 17 

//COnditional statements. They are commands that make your program or application to perform some operation/action, only if condition(s) are met. This allows your program to behave humanly. Condtional statements are written using the if...else block where of the condition(s) are met, the code snippet inside the if block is executed, else the code snippet in the else block are executed. eg.

let active = true
if (active == true) {
    console.log("Start coding")
}
else {
    console.log("Takeeeee a nap!")
}

//  Falsey values, that would execute even with the cleared. like they'd give you negative and all.

/*
false 
empty string
null
undefined
0 and...
NaN which means not a number, basically. 

full meaning of elif is else if. 
*/

let gender = "male"

if (gender == "male") {
    console.log("This is a human.")
}

else if (gender == "female") {
    console.log("This is a human.")
}

else {
    console.log("This is robot, feigning to be a human, hmph!")
}




//Operators in JS
/*
%  == Modulo/ remainder
/  == Divison
* == Multiplication
** == raise to the power of 
>= == greater than or equal to
<= == less than equal to
! == prounounced as bang, but means not.
|| == or
// && == and */

//Assignment 

/* 
1. Loop through a range of number 1 - 20 and print, fizz if the number is divisable by 3, print buzz if the number is divisible by 5, and finally print fizzbuss if the nymber is both divisible by 3 and 5.

2. Iterate through 1 - 20 and print even if the number is divisible by 2. 
*/

// Day skrr: 18. 

/*
Inbuilt functions for JS for showing or displaying .

Asking users for information. */

// a. This can be done using the prompt function. Using promnpt to collect information  from theuser by statin gthe question inside the parenthesis of the prompt function. Note, all information gotten through the prompt function is always a string data type. 

// let user_name = prompt ("What is your name?")
// console.log (typeof Number (user_name))

//Display information to user.
// This is done using the alert funtion. 

// alert ("This is my message to you.")

// Letting the user make decisios. 
// The confirming function returns true or false,based on what the user is selecting from the options presented by the function. 


// // let userChoice = confirm ("Are you sure you want to proceed?")
// if (userChoice) {
//     window.location.assign ("./../Bootstraps/index.html")
// }

// else {
//     alert ("You can leave now, please.")
// window.close
// }
// 
// Functions. 
/*
A function is a reusable block of code written once and used to solve multiple simimlar problems. A function can be created using the function keyword, then a name and the parenthesis for external information, and a curly bracket (also called braces or blocks) to hold the code snippet together. A function can either return a response/result by using a return keyword or console.log it or nothing. A function is first created and then invoked/called to action.  
*/

function say_hello() {
    console.log("Hello, there.")
    return "Hello"
    console.log("Before action.")
}
//  declarative expression (and/or anonymous) is a type of function declared by the function keyword. like the one above.   

// invoke the function. Without invoking the function, it'll not display.
say_hello()

let caller = say_hello()
console.log(caller)


// Day skrr 18, Friday.

// Function expression. Or expresive funtions. 
// This type of function is saced to a variable and the name of that variable becomes the name for the function. 
const greet = function () {
    console.log("hi, user.")
}

greet()

//  Anonymous or fat arrow function. 
// It is a function without a name, basically used as an argument to another function called a higer order function. 

// function () {} or...
// ()  => {}


// FUnctions that accept arguments. 

const greetUser = function (name, country = "Nig") { //when you pass in a value here, it is called a parameter. 
    console.log(`Hi ${name} from ${country}`);
}

greetUser("Boss", "Nigeria")
greetUser("Mike", "South Africa") //Outside here, it is called arguments. 
greetUser("Mike") //Helps you with a default

// Example 2, write a function that adds two numbers then. 
function sum2numbers(a, b) {
    console.log(a + b)
    console.log(`The summation of ${a} and ${b} is equal to ${a + b}`)
}

sum2numbers(5, 8)




// Ask the user to submit their weight and height, save these to a variable. Then create a function that accepts height, and weight as an argument and log the BMI of their body. 


// // Day skrr: 19.
// // Write a function that pluarlize a word or words.  
// /*
// for words like:
//  boy = boys 
//  wife = wives
//  baby = babies
//  ox = oxen
//  sheep = sheep 
//  money = money
// trousers 
// jeans
// water
// */
// function pluralize (word) {
//     if (typeof word != "number") {
//         word = word.toLowerCase ()

//          let initial = word

//          let plainText = ["money", "jeans", "water", "sheep" ]

//         if (plainText.includes (word)) {
//             console.log (word)

//         }

//         else if (word == "boy") {
//             word = word + "s"
//             console.log (word)
//         }
//         else if (word.endsWith ("fe")) {
//             word = word.replace ("fe", "ves")
//         }
//         else if (word.endsWith ("y")){
//             word = word.replace ("ies", "y")
//         }
//else if (word.endsWith ("x")){
//             word = word.replace ("en"")
//         }
//         else {
//             word = word + "s"
//             console.log (`The plural version of ${initial} is ${word} `)
//         }
//     }
//     else {
//          console.log ("This input is incorrect, you dadblamed idiot! Enter alphabets and words, not numbers or foreign characters.")
//     }

//     // Calling the functionssss 😊

//     pluralize ("money")
//     pluralize ("boy")
//     pluralize ("wife")
//     pluralize ("ox")
//     pluralize("trousers")

//     // else }
// // if plainText.includes (word) {
// //     console.log (word)
// // }

// // else if 

// //     if (word == "boy")   {
// //         word = word + "s"
// //         console.log (word);
// //     }
// //     else if (word == b)
// }


// // DOM: Documents,object manipulation
// /*
// Ways of selectiong HTMl files. 
// Method is...these below because they have dots before them.
// 1. getElementById
// 2. getElementByCLassName()
// 3. getElementByTagName()
// 4. querySelector ()
// 5. querySelectorAll ()

// Note: the easiest to use is the querySelector () as it is not restricted to a single format, it is universal (accepts any format)
// */

let headingOne = document.querySelector("#head")
console.log(headingOne)


// Day skrr: 20 
// Manipulating in Javascript
headingOne.textContent = "Javascript is now!"
headingOne.innerHTML += " And it would be now."

// Using Javascript to style.
headingOne.style.backgroundColor = "purple"
headingOne.style.color = "white"
headingOne.style.padding = "10px 20px"

// Using Js to write an attribute 
headingOne.setAttribute("class", "my_heading")
headingOne.setAttribute("another", "my_thing")

// Using JS to remove an attribute
headingOne.removeAttribute("another")

// Using JS to create an element in HTML
let famousBtn = document.createElement("button")
famousBtn.textContent = "Buy"
famousBtn.setAttribute("disabled", "true")

// Make the button enabled only when the user subscribes
let subscribe = false
if (subscribe) {
    famousBtn.removeAttribute("disabled")
}
// Move the element ot that html file
let htmlHost = document.querySelector(".host")
htmlHost.appendChild(famousBtn)

// Exercise

/* 
Create an website tag with the content "Visit my favorite site here", fix the necessary content and make sure it opens on another tab then push the element to the html file so it is visible to the users.
*/

let website = document.createElement("a")
website.textContent = "Check my favorite website"
website.setAttribute("href", "https://www.oceanofpdf.com")
website.setAttribute("target", "_blank")
htmlHost.appendChild(website)

//Transferring function from user to database. or to compare to be sure. You create the form first. 
// Trying to get values from the html input, call them all first.
let userName = document.querySelector("#username")
let userPassword = document.querySelector("#userPassword")
let userEmail = document.querySelector("#userEmail")

let btn = document.querySelector(".btn")

// Use anonymous function to see the input values when they click
btn.addEventListener("click", (e) => {
    e.preventDefault()//This would stop it from refreshing continually.
    console.log(userName.value, userPassword.value)
})


// Day skrr: 21
// Event Continues

btn.addEventListener("click", (e) => {
    e.preventDefault()//This would stop it from refreshing continually.

    //  database credentials
    let db_name, db_email, db_password
    db_name = "Bizmarrow"
    db_email = "biz@gmail.com"
    db_password = "year2025"

    // current user credentials

    let name, email, password
    name = userName.value
    email = userEmail.value
    password = userPassword.value

    // Verification logic

    if (name === ""|| password == "" || email == "" ) {
        alert ("Please fill the form.") //Checking if the user did or did not fill anything in.
    }

    else if (password.length <=7) {
        alert ("Please input a longer password") //Checking if or if not the passwords are longer or not than 7. and not equal to 7.
    }
    else if (name === db_name && email === db_email && password === userPassword) {
        alert("Login successful")
    }
    //   triple equal sign === for deeper check. 
    // Navigate user to the next protected page
    else {
        alert("Incorrect credentials, please input valid login.")
    }
})


//Math. 

// Convert from negattive to the positive value
// console.log (Math.abs(-45))
// console.log (Math.floor(34.23)) //round down
// console.log (Math.ceil(34.23)) //round up.
// console.log (Math.trunc(34.23)) //round up.

console.log (Math.random() * 100) //generate a random number

// Sample mini project to generate advice. 

let adviceBank, advice_text, next_btn, random_index
advice_text = document.querySelector(".advice_text")
next_btn = document.querySelector(".next_btn")
adviceBank = ["Eat healthy to live healthy", "Deny all evidence even if they catch you", "Just do it"]
advice_text = document.querySelector(".advice_text")

next_btn.addEventListener("click", next)
function next () {
    random_index = Math.trunc (Math.random()* adviceBank.length)
    advice_text.textContent = adviceBank[random_index]
}















// Ajax: Asynchronous Java Script XML.
// Addtional assignment.

/*Download Git on laptop.
Create an account on Github and Vercel.com
*/

