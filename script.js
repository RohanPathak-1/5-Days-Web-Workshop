// var -> can be chnaged, 
// let -> can be changed,
// const -> constant, no chnage in value 

// console= log, warn, error

//EASY INTRO::::::::::::::::::::::::::::::::::::::::::

// let a= 5;
// let b= 'Rohan'

// console.log(a);
// console.log(b);
// console.error(a);

// flow control::::::::::::::::::::::::::::::::::::::::

// let a= 5;
// if(a>3){
//     console.log("Greater")
// } else{
//     console.log("Smaller")
// }

// LOOP ::::::::::::::::::::::::::::::::::::::::::::::

// for(let i=1; i<3; i++){
//     console.log(i)
// }






// FUNCTIONS = block of codes ::::::::::::::::::::::::::::::::::::::::::::::

// function greet(){
//     console.log("Godd Morning", );
// }

// greet("") // function only runs when function is called, and here greet is the function name and in this line we ncalled the function and hence the function gets executed!




// function greet(a){
//     console.log("Godd Morning", a);
// }

// greet("Ram")





// POP-UP BOX :::::::::::::::::::::::::::::::::::::::

// alert("Java Test")

// confirm("Are you sure?")

// let name = prompt("K ho naam?");
// alert(name)



// OBJECT -> Stores data -> key&value pairs ::::::::::

// let student = {   //INTRO SYNTAX
//     key: value 
// }

// let student = {
//     name: "Rohan Pathak",
//     address: "Khairahani",
//     college: "OXFORD",
//     faculty: "BE Computer"
// }

// console.log(student.name) 

// document.write(student.name + "<br>") //Not console view
// document.write(student.college)

//AARAY CONCEPT= Strats from 0 :::::::::::::::::::::::

// let student = [
//     "Rohan",
//     "Ram",
//     "Hari"
// ]
// // console.log(student) //Console view

// document.write(student + "<br>") // "+ and <br>" helps to break the line
// document.write(student[0])

// FORM VALIDATION FROM test.html

// function validate(){

//     let name= document.getElementById("name").value;
//     let email= document.getElementById("email").value;
//     let password= document.getElementById("password").value;

//     //Validation starts now

//     if (!name || name.length < 8) {
//         alert("Name must be at least 8 characters.") 
//         return false;
//     }
    
//     if (!email.includes("@")){
//         alert("Invalid email!")
//         return false;
//     }

//     if (password.length < 6){
//         alert("Password must be at least 6 characters");
//         return false;
//     }

//     alert("Form submitted successfully!")
//     return true;
// }







