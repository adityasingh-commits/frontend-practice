// DOC SELECTORS

// Add Note button ko select kar rahe hain.
// Is button par click karne se form open hoga.
let addNote = document.querySelector('#add-note');

// New Call form ke main container ko select kar rahe hain.
// Isko show/hide karke form ko open aur close karenge.
let formContainer = document.querySelector(".form-container");

// Left side ke buttons ka container.
// Form open hone par ise hide karenge.
let leftIcon = document.querySelector(".left-icon");

// Right side ke color dots ka container.
// Form open hone par ise bhi hide karenge.
let rightColors = document.querySelector(".right-colors")

// Form close karne wale button ko select kar rahe hain.
let closeForm = document.querySelector(".closeForm")

// Main form element ko select kar rahe hain.
let form = document.querySelector("form");

// Form ke andar Image URL input ko select kar rahe hain.
let imageUrl = form.querySelector('input[placeholder="https://example.com/photo.jpg"]');

// Form ke andar Full Name input ko select kar rahe hain.
let fullName = form.querySelector('input[placeholder="Enter full name"]');

// Form ke andar Home Town input ko select kar rahe hain.
let homeTown = form.querySelector('input[placeholder="Enter home town"]');

// Form ke andar Purpose input ko select kar rahe hain.
let purpose = form.querySelector('input[placeholder="e.g., Quick appointment note"]');

// Saare category radio buttons ko select kar rahe hain.
// querySelectorAll() multiple elements return karta hai,
// isliye baad mein forEach() use karenge.
let category = form.querySelectorAll('input[name="category"]');

// Form ke submit button ko select kar rahe hain.
let submitForm = form.querySelector('.submitForm')

// Cards ko jis container ke andar add karna hai,
// us stack element ko select kar rahe hain.
const stack = document.querySelector(".stack")

// Up button ko select kar rahe hain.
// Isse card order change karenge.
const upBtn = document.querySelector("#upBtn")

// Down button ko select kar rahe hain.
// Isse card order opposite direction mein change karenge.
const downBtn = document.querySelector("#downBtn") 


// CODE STARTS HERE


// ========================================================
// LOCAL STORAGE MEIN TASK SAVE KARNA
// ========================================================

// Ye function ek task/object ko localStorage mein save karta hai.
// localStorage sirf string store karta hai,
// isliye object/array ko JSON.stringify() karna padta hai.

function saveToLocalStorage(obj){

    // Check kar rahe hain ki "tasks" naam ka data
    // localStorage mein pehle se exist karta hai ya nahi.
    
    if(localStorage.getItem("tasks") === null){

        // Agar pehle koi task nahi hai,
        // to empty array create karenge.
        let oldTasks = [];

        // New task object ko array mein add kar rahe hain.
        

        oldTasks.push(obj);

        // Array ko JSON string mein convert karke
        // localStorage mein save kar rahe hain.
        localStorage.setItem("tasks" , JSON.stringify(oldTasks));

    } else{

        // Agar tasks already exist karte hain,
        // to localStorage se purane tasks nikal rahe hain.
        let oldTasks = localStorage.getItem("tasks");

        // localStorage se data string form mein milta hai.
        // JSON.parse() us string ko wapas array/object mein convert karta hai.
        oldTasks = JSON.parse(oldTasks);

        // Existing array mein new task add kar rahe hain.
        oldTasks.push(obj);

        // Updated array ko JSON string mein convert karke
        // localStorage mein dobara save kar rahe hain.
        localStorage.setItem("tasks" , JSON.stringify(oldTasks));
    }
}



// ========================================================
// FORM OPEN KARNA
// ========================================================

// Add Note button par click event laga rahe hain.
addNote.addEventListener("click" , function(){

    // Form ko visible kar rahe hain.
    formContainer.style.display = "initial";

    // Form open hone par left buttons hide kar rahe hain.
    leftIcon.style.display = "none";

    // Form open hone par right-side colors bhi hide kar rahe hain.
    rightColors.style.display = "none";
})



// ========================================================
// FORM CLOSE KARNA
// ========================================================

// Close button par click hone par form close hoga.
closeForm.addEventListener("click" , function(){

    // Form ko hide kar rahe hain.
    formContainer.style.display = "none";

    // Left buttons ko wapas show kar rahe hain.
    leftIcon.style.display = "flex";

    // Right colors ko bhi wapas show kar rahe hain.
    rightColors.style.display = "flex";
})



// ========================================================
// FORM SUBMIT
// ========================================================

// Form submit hone par ye function chalega.
form.addEventListener("submit", function (event) {

    // Browser ka default form submission prevent kar rahe hain.
    // Isse page reload nahi hoga.
    event.preventDefault();


    // ====================================================
    // INPUT VALUES NIKALNA
    // ====================================================

    // .value se input ke andar ka text milta hai.
    // .trim() extra spaces ko remove karta hai.

    const imageUrlValue = imageUrl.value.trim();

    const fullNameValue = fullName.value.trim();

    const homeTownValue = homeTown.value.trim();

    const purposeValue = purpose.value.trim();


    // ====================================================
    // CATEGORY CHECK KARNA
    // ====================================================

    // Initially maan rahe hain ki koi category select nahi hui.
    let selected = false;

    // Saare radio buttons par loop chala rahe hain.
    category.forEach(function (cat){

        // Check kar rahe hain ki current radio button selected hai ya nahi.
        if(cat.checked){

            // Agar selected hai to uski value store kar rahe hain.
            // Example: emergency, important, urgent, no-rush
            selected = cat.value;
        }
    })


    // ====================================================
    // FORM VALIDATION
    // ====================================================

    // Image URL empty hai to error dikhao.
    if(imageUrlValue === ""){
        alert("Please enter an Image URL")

        // return function ko yahin stop kar deta hai.
        return;
    }


    // Full Name empty hai to error.
    if(fullNameValue === ""){
        alert("Please enter your Full Name")
        return;
    }


    // Home Town empty hai to error.
    if(homeTownValue === ""){
        alert("Please enter your Home Town")
        return;
    }


    // Purpose empty hai to error.
    if(purposeValue === ""){
        alert("Please enter the Purpose")
        return;
    }


    // Agar category select nahi hui to error.
    if(!selected){
        alert("Please select a category");
        return;
    }


    // ====================================================
    // TASK KO LOCAL STORAGE MEIN SAVE KARNA
    // ====================================================

    // Form ki saari values ko ek object ke form mein
    // saveToLocalStorage() function ko bhej rahe hain.

    saveToLocalStorage({
        imageUrlValue,
        fullNameValue,
        homeTownValue,
        purposeValue,
        selected
    })


    // Submit hone ke baad form ke saare inputs
    // initial state mein reset ho jayenge.
    form.reset();


    // ====================================================
    // FORM CLOSE KARNA
    // ====================================================

    // Form ko hide kar rahe hain.
    formContainer.style.display = "none";

    // Left buttons ko wapas show kar rahe hain.
    leftIcon.style.display = "flex";

    // Right colors ko wapas show kar rahe hain.
    rightColors.style.display = "flex";


    // ====================================================
    // CARDS KO REFRESH KARNA
    // ====================================================

    // Existing cards ko remove kar rahe hain.
    // Iske baad showCards() saare tasks ko
    // fresh cards ke form mein create karega.
    stack.innerHTML = "";

    // localStorage ke saare tasks se cards dobara create karenge.
    showCards();

    // Cards ki stacking position update karenge.
    updateStack();

});



// ========================================================
// CARDS SHOW KARNA
// ========================================================

// Ye function localStorage mein saved
// saare tasks ko screen par cards ke form mein show karta hai.

function showCards() {


    // localStorage se tasks retrieve kar rahe hain.
    //
    // JSON.parse() string ko JavaScript array mein convert karta hai.
    //
    // || [] ka matlab:
    // Agar tasks nahi mile to empty array use karo.

    let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];


    // Stack container ko select kar rahe hain.
    let stack = document.querySelector(".stack");


    // Har task ke liye ek card create hoga.
    allTasks.forEach(function (task) {


        // =========================================
        // MAIN CARD
        // =========================================

        // JavaScript se ek new div element create kar rahe hain.
        let card = document.createElement("div");

        // Card ko note-card class de rahe hain.
        // CSS isi class se card ko style karega.
        card.classList.add("note-card");


        // =========================================
        // PROFILE IMAGE
        // =========================================

        // Image ke liye wrapper div create kar rahe hain.
        let profileImage = document.createElement("div");

        profileImage.classList.add("profile-image");


        // Actual image element create kar rahe hain.
        let img = document.createElement("img");


        // Task object se saved image URL ko
        // image ke src mein set kar rahe hain.
        img.src = task.imageUrlValue;

        img.alt = "Profile";


        // Image ko profile-image container ke andar add kar rahe hain.
        profileImage.appendChild(img);


        // =========================================
        // NAME
        // =========================================

        // Name ke liye h2 element create kar rahe hain.
        let name = document.createElement("h2");

        // Task se saved full name ko h2 ke andar daal rahe hain.
        name.textContent = task.fullNameValue;


        // =========================================
        // DETAILS
        // =========================================

        // Home Town aur Purpose ko hold karne ke liye
        // details container create kar rahe hain.
        let details = document.createElement("div");

        details.classList.add("details");


        // =========================================
        // HOME TOWN
        // =========================================

        // Home Town ki ek row create kar rahe hain.
        let homeTown = document.createElement("div");


        // "Home Town" label create kar rahe hain.
        let homeTownLabel = document.createElement("span");

        homeTownLabel.textContent = "Home Town";


        // Actual home town value ke liye strong element.
        let homeTownValue = document.createElement("strong");

        homeTownValue.textContent = task.homeTownValue;


        // Label aur value ko homeTown row mein add kar rahe hain.
        homeTown.appendChild(homeTownLabel);

        homeTown.appendChild(homeTownValue);


        // =========================================
        // PURPOSE
        // =========================================

        // Purpose ki ek row create kar rahe hain.
        let purpose = document.createElement("div");


        // Purpose label.
        let purposeLabel = document.createElement("span");

        purposeLabel.textContent = "Purpose";


        // Actual purpose value.
        let purposeValue = document.createElement("strong");

        purposeValue.textContent = task.purposeValue;


        // Label aur value ko purpose row mein add kar rahe hain.
        purpose.appendChild(purposeLabel);

        purpose.appendChild(purposeValue);


        // =========================================
        // DETAILS KO MAIN CONTAINER MEIN ADD KARNA
        // =========================================

        // Home Town aur Purpose dono ko
        // details container ke andar add kar rahe hain.
        details.appendChild(homeTown);

        details.appendChild(purpose);


        // =========================================
        // CARD BUTTONS
        // =========================================

        // Call aur Message buttons ka container.
        let cardButtons = document.createElement("div");

        cardButtons.classList.add("card-buttons");


        // =========================================
        // CALL BUTTON
        // =========================================

        // Call button create kar rahe hain.
        let callButton = document.createElement("button");

        callButton.classList.add("call-btn");


        // Remix Icon ke liye i element create kar rahe hain.
        let phoneIcon = document.createElement("i");

        phoneIcon.classList.add("ri-phone-line");


        // Phone icon ko Call button ke andar add kar rahe hain.
        callButton.appendChild(phoneIcon);


        // Button mein Call text add kar rahe hain.
        callButton.append(" Call");


        // =========================================
        // MESSAGE BUTTON
        // =========================================

        // Message button create kar rahe hain.
        let messageButton = document.createElement("button");

        messageButton.classList.add("message-btn");

        messageButton.textContent = "Message";


        // =========================================
        // BUTTONS KO CONTAINER MEIN ADD KARNA
        // =========================================

        // Dono buttons ko card-buttons ke andar daal rahe hain.
        cardButtons.appendChild(callButton);

        cardButtons.appendChild(messageButton);


        // =========================================
        // SAARE ELEMENTS KO MAIN CARD MEIN ADD KARNA
        // =========================================

        // Card ke andar profile image add kar rahe hain.
        card.appendChild(profileImage);

        // Card ke andar name add kar rahe hain.
        card.appendChild(name);

        // Card ke andar details add kar rahe hain.
        card.appendChild(details);

        // Card ke andar buttons add kar rahe hain.
        card.appendChild(cardButtons);


        // =========================================
        // CARD KO STACK MEIN ADD KARNA
        // =========================================

        // Complete card ko stack container ke andar add kar rahe hain.
        stack.appendChild(card);

    });
}



// Page load hote hi saved tasks ko cards ke form mein show karna.
showCards();



// ========================================================
// CARD STACK UPDATE KARNA
// ========================================================

// Ye function cards ki position ke according
// unka z-index, transform aur opacity change karta hai.

function updateStack(){

    // Stack ke andar ke saare note cards select kar rahe hain.
    const cards  = document.querySelectorAll(".stack .note-card")


    // Sirf first 3 cards ko visible stack effect denge.
    //
    // index 0 → front card
    // index 1 → second card
    // index 2 → third card

    for(let index = 0; index < 3 ; index++){

        // Card ka z-index set kar rahe hain.
        // Front card ka z-index sabse high hoga.
        card.style.zIndex = 3 - index;

        // Har next card ko thoda neeche aur chhota kar rahe hain.
        card.style.transform = `translateY(${index*10}px) scale(${1 - index*0.02})`;

        // Back cards ko thoda transparent kar rahe hain.
        card.style.opacity = `${1-index*0.03}`;
    }
}



// ========================================================
// UP BUTTON
// ========================================================

// Up button click hone par first card ko
// stack ke end mein move karenge.
//
// Example:
// A
// B
// C
//
// becomes:
// B
// C
// A

upBtn.addEventListener("click" , function(){

    // Stack ka first card select kar rahe hain.
    let firstChild = stack.firstElementChild;

    if(firstChild){

        // First card ko stack ke end mein move kar rahe hain.
        stack.appendChild(firstChild);

        // New order ke according styling update kar rahe hain.
        updateStack();
    }
})



// ========================================================
// DOWN BUTTON
// ========================================================

// Down button click hone par last card ko
// stack ke beginning mein move karenge.
//
// Example:
// A
// B
// C
//
// becomes:
// C
// A
// B

downBtn.addEventListener("click" , function(){

    // Stack ka last card select kar rahe hain.
    let lastChild = stack.lastElementChild;

    if(lastChild){

        // Last card ko stack ke first position par move kar rahe hain.
        stack.insertBefore(lastChild , stack.firstElementChild);

        // New order ke according styling update kar rahe hain.
        updateStack();
    }
})