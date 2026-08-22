// DOC SELECTORS



let addNote = document.querySelector('#add-note');

let formContainer = document.querySelector(".form-container");

let leftIcon = document.querySelector(".left-icon");

let rightColors = document.querySelector(".right-colors")

let closeForm = document.querySelector(".closeForm")

let form = document.querySelector("form");

let imageUrl = form.querySelector('input[placeholder="https://example.com/photo.jpg"]');

let fullName = form.querySelector('input[placeholder="Enter full name"]');

let homeTown = form.querySelector('input[placeholder="Enter home town"]');

let purpose = form.querySelector('input[placeholder="e.g., Quick appointment note"]');

let category = form.querySelectorAll('input[name="category"]');

let submitForm = form.querySelector('.submitForm')



// CODE STARTS HERE

// LocalStorage mein save karna 
function saveToLocalStorage(obj){

    //purane localstorage data nikalo
    
    if(localStorage.getItem("tasks") === null){  // agar pehle se task nhi hai localStorage mein
        let oldTasks = [];  // oldTask ki value empty array hogi fir usme new objects dalenge 
        oldTasks.push(obj);   // naya object push karo task array mein
        localStorage.setItem("tasks" , JSON.stringify(oldTasks));  // jo array bana usko stringify karke localStorage mein save karo

    } else{   // agar pehle se task hai localStorage mein 
        let oldTasks = localStorage.getItem("tasks");  // purane tasks naam se jo localStorage mein hai usko oldTask mein lelo
        oldTasks = JSON.parse(oldTasks);  // oldTasks ko ek actual array banao
        oldTasks.push(obj);  // oldTask mein naya obj daalo
        localStorage.setItem("tasks" , JSON.stringify(oldTasks)); // jo array bana usko stringify karke localStorage mein save karo
    }

    


}


addNote.addEventListener("click" , function(){
    formContainer.style.display = "initial";
    leftIcon.style.display = "none";
    rightColors.style.display = "none";
})

closeForm.addEventListener("click" , function(){
    formContainer.style.display = "none";
    leftIcon.style.display = "flex";
    rightColors.style.display = "flex";
})


form.addEventListener("submit", function (event) {

    event.preventDefault();

    const imageUrlValue = imageUrl.value.trim();
    const fullNameValue = fullName.value.trim();
    const homeTownValue = homeTown.value.trim();
    const purposeValue = purpose.value.trim();

    let selected = false;
    category.forEach(function (cat){
        if(cat.checked){
            selected = cat.value;
        }
    })
    
    if(imageUrlValue === ""){
        alert("Please enter an Image URL")
        return;
    }

    if(fullNameValue === ""){
        alert("Please enter your Full Name")
        return;
    }

    if(homeTownValue === ""){
        alert("Please enter your Home Town")
        return;
    }

    if(purposeValue === ""){
        alert("Please enter the Purpose")
        return;
    }

    if(!selected){
        alert("Please select a category");
        return;
    }

    saveToLocalStorage({
        imageUrlValue,
        fullNameValue,
        homeTownValue,
        purposeValue,
        selected
    })

    form.reset();
});

function showCards(){
    let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let stack = document.querySelector(".stack");

    allTasks.forEach(function (task){
        // STACK
    


    // CARD 3 - BACK CARD
    let card3 = document.createElement("div");
    card3.classList.add("note-card", "card-3");


    // CARD 2 - MIDDLE CARD
    let card2 = document.createElement("div");
    card2.classList.add("note-card", "card-2");


    // CARD 1 - MAIN CARD
    let card1 = document.createElement("div");
    card1.classList.add("note-card", "card-1");


    // PROFILE IMAGE
    let profileImage = document.createElement("div");
    profileImage.classList.add("profile-image");

    let img = document.createElement("img");

    img.src = task.imageUrlValue;
    img.alt = "Profile";

    profileImage.appendChild(img);


    // NAME
    let name = document.createElement("h2");
    name.textContent = task.fullNameValue;


    // DETAILS
    let details = document.createElement("div");
    details.classList.add("details");


    // HOME TOWN
    let homeTown = document.createElement("div");

    let homeTownLabel = document.createElement("span");
    homeTownLabel.textContent = "Home Town";

    let homeTownValue = document.createElement("strong");
    homeTownValue.textContent = task.homeTownValue;

    homeTown.appendChild(homeTownLabel);
    homeTown.appendChild(homeTownValue);


    // BOOKINGS
    let bookings = document.createElement("div");

    let bookingsLabel = document.createElement("span");
    bookingsLabel.textContent = "Purpose";

    let purposeValue = document.createElement("strong");
    purposeValue.textContent = task.purposeValue;

    bookings.appendChild(bookingsLabel);
    bookings.appendChild(purposeValue);


    // Add details to details container
    details.appendChild(homeTown);
    details.appendChild(bookings);


    // CARD BUTTONS
    let cardButtons = document.createElement("div");
    cardButtons.classList.add("card-buttons");


    // CALL BUTTON
    let callButton = document.createElement("button");
    callButton.classList.add("call-btn");

    let phoneIcon = document.createElement("i");
    phoneIcon.classList.add("ri-phone-line");

    callButton.appendChild(phoneIcon);
    callButton.append(" Call");


    // MESSAGE BUTTON
    let messageButton = document.createElement("button");
    messageButton.classList.add("message-btn");

    messageButton.textContent = "Message";


    // Add buttons to button container
    cardButtons.appendChild(callButton);
    cardButtons.appendChild(messageButton);


    // Add everything to main card
    card1.appendChild(profileImage);
    card1.appendChild(name);
    card1.appendChild(details);
    card1.appendChild(cardButtons);


    // Add cards to stack
    stack.appendChild(card3);
    stack.appendChild(card2);
    stack.appendChild(card1);
    })
}

showCards();