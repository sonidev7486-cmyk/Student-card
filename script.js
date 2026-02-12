let btn =document.getElementById("GeneratorBtn")
let marksInput =document.getElementById("marks")
let marksValue= document.getElementById("marksValue")

// marks value show
marksInput.addEventListener("input", function(){
    marksValue.innerText= marksInput.value;

})
// get value
btn.addEventListener("click", function(){
    let name=document.getElementById("name").value;
    let roll=document.getElementById("roll").value;
    let email=document.getElementById("email").value;
    let age=document.getElementById("age").value;
    // gender
    let gender=document.querySelector('input[name="gender"]:Checked');
    gender = gender ? gender.value:"--";  
    
    
    //course
    let selectedCourses = document.querySelectorAll('input[type="checkbox"]:checked')
    let course = [];
    selectedCourses.forEach((c)=>course.push(c.value));


// marks

let marks = marksInput.value;
// Show card

document.getElementById("cardName").innerText= name || "student Name";
document.getElementById("cardRoll").innerText= roll ? "Roll No"  + roll:"Roll No: --"; 
document.getElementById("cardEmail").innerText= email ? "Email"  + email:"Email: --"; 
document.getElementById("cardAge").innerText= age ? "Age"  + age :"Age: --"; 
document.getElementById("cardGender").innerText= "Gender:" + gender;
document.getElementById("cardCourses").innerText= course.length ? "Course:" + course.join(","):"Course:--";
document.getElementById("cardMarks").innerText= "Marks:" + marks + "/100";

// img

const photoInput = document.getElementById("photo");
const cardImage =document.getElementById("cardImage");

if(photoInput.files && photoInput.files[0]){
    const reder = new FileReader();
    reder.onload = function(e){
        cardImage.src = e.target.result;
    };
    reder.readAsDataURL(photoInput.files[0]);
 } else {
        cardImage.src ="https://picsum.photos/200/300"
    }
})