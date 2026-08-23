# 📇 Follow-Up Card Generator

A simple **Follow-Up Card Generator** built with **HTML, CSS and Vanilla JavaScript**.

The project allows users to create contact/follow-up cards by entering an image URL, name, hometown, purpose and category. The data is stored in the browser's **LocalStorage**, so cards remain available after refreshing the page.

## 📸 Screenshots

> Add your project screenshots inside the `screenshots` folder using the names shown below.



### New Call Form

![New Call Form](screenshots/form.png)

### Card Stack

![Card Stack](screenshots/card-stack.png)


---

## ✨ Features

- Create new follow-up/contact cards
- Image URL support
- Full name, hometown and purpose fields
- Category selection:
  - Emergency
  - Important
  - Urgent
  - No Rush
- Form validation
- Reset form after successful submission
- Open/close form UI
- Dynamic card creation using JavaScript
- Cards generated using `document.createElement()`
- Cards stored in LocalStorage
- Cards restored automatically after page refresh
- Card stack UI using CSS `nth-child()`
- Up and Down buttons to change card order
- Smooth card movement using CSS transitions
- Responsive layout for smaller screens

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and form |
| CSS3 | Styling, layout, card stack and animations |
| JavaScript | DOM manipulation, validation and card generation |
| LocalStorage | Saving tasks in the browser |
| Remix Icon | Icons used in the UI |

---

## 📁 Project Structure

```text
follow-up-card-generator/
│
├── index.html
├── style.css
├── scriptR.js
│
└── screenshots/
    ├── main-ui.png
    ├── form.png
    ├── card-stack.png
    └── multiple-cards.png
```

---

# 🚀 How the Project Works

The project follows this basic flow:

```text
User clicks Add Note
        ↓
Form opens
        ↓
User enters details
        ↓
Form validation
        ↓
Create task object
        ↓
Save object in LocalStorage
        ↓
Create card using JavaScript
        ↓
Add card to .stack
        ↓
CSS creates stack appearance
        ↓
Up / Down buttons change card order
```

---

# 🧩 Step-by-Step Approach to Build This Project

## Step 1 — Create the basic HTML structure

First create the main containers:

```html
<div class="form-container">
    ...
</div>

<div class="note-container">
    <div class="left-icon">
        ...
    </div>

    <div class="stack">
    </div>

    <div class="right-colors">
        ...
    </div>
</div>
```

The important idea is to separate the UI into:

- Form
- Left controls
- Card stack
- Right color controls

---

## Step 2 — Build the form

Add inputs for:

1. Image URL
2. Full Name
3. Home Town
4. Purpose

Then add radio buttons for categories.

Example:

```html
<input type="radio" name="category" value="emergency">
```

Using the same `name` makes the radio buttons behave as one group.

---

## Step 3 — Style the UI with CSS

Create the basic visual design:

- Centered layout
- White form
- Rounded corners
- Buttons
- Input fields
- Category pills
- Card design
- Shadows
- Responsive layout

At this stage, focus only on making the UI look correct.

---

## Step 4 — Select HTML elements using JavaScript

Use `querySelector()` and `querySelectorAll()`.

For example:

```js
let form = document.querySelector("form");

let fullName = form.querySelector(
    'input[placeholder="Enter full name"]'
);

let category = form.querySelectorAll(
    'input[name="category"]'
);
```

This gives JavaScript access to the HTML elements.

---

## Step 5 — Open and close the form

Add a click event to the Add button:

```js
addNote.addEventListener("click", function() {
    formContainer.style.display = "initial";
});
```

Then hide the form using the Close button:

```js
closeForm.addEventListener("click", function() {
    formContainer.style.display = "none";
});
```

Also hide/show the surrounding controls when the form opens and closes.

---

## Step 6 — Handle form submission

Listen for the form's `submit` event:

```js
form.addEventListener("submit", function(event) {
    event.preventDefault();

    // validation + saving
});
```

`preventDefault()` stops the browser from refreshing/submitting the page normally.

---

## Step 7 — Get input values

Read the values entered by the user:

```js
const imageUrlValue = imageUrl.value.trim();
const fullNameValue = fullName.value.trim();
const homeTownValue = homeTown.value.trim();
const purposeValue = purpose.value.trim();
```

`.trim()` removes unnecessary spaces from the beginning and end.

---

## Step 8 — Validate the form

Check each field before creating the card:

```js
if (fullNameValue === "") {
    alert("Please enter your Full Name");
    return;
}
```

For the radio buttons, loop through all categories:

```js
let selected = false;

category.forEach(function(cat) {
    if (cat.checked) {
        selected = cat.value;
    }
});
```

If no category was selected:

```js
if (!selected) {
    alert("Please select a category");
    return;
}
```

---

## Step 9 — Create a task object

After validation, combine all values into one object:

```js
{
    imageUrlValue,
    fullNameValue,
    homeTownValue,
    purposeValue,
    selected
}
```

This object represents **one complete card/task**.

---

## Step 10 — Save the task in LocalStorage

Create a function:

```js
function saveToLocalStorage(obj) {
    ...
}
```

The logic is:

```text
Check LocalStorage
       ↓
Does "tasks" exist?
       ↓
   No ─────── Yes
   ↓           ↓
Create []    Get old data
   ↓           ↓
Push object  JSON.parse()
   ↓           ↓
Save array ← Push object
       ↓
JSON.stringify()
       ↓
LocalStorage
```

### Why JSON?

LocalStorage stores data as strings.

Therefore:

```js
JSON.stringify(array)
```

converts an array into a string.

And:

```js
JSON.parse(string)
```

converts it back into a JavaScript array/object.

---

## Step 11 — Reset and close the form

After successful submission:

```js
form.reset();

formContainer.style.display = "none";
leftIcon.style.display = "flex";
rightColors.style.display = "flex";
```

This clears the form and returns the UI to its original state.

---

## Step 12 — Read tasks from LocalStorage

When the page loads, retrieve the saved tasks:

```js
let allTasks =
    JSON.parse(localStorage.getItem("tasks")) || [];
```

The `|| []` ensures that if no tasks exist, we work with an empty array instead of getting an error.

---

## Step 13 — Create cards dynamically

Instead of writing every card manually in HTML, create it using JavaScript:

```js
let card = document.createElement("div");

card.classList.add("note-card");
```

Then create its children:

```text
Card
│
├── Profile Image
├── Name
├── Details
│   ├── Home Town
│   └── Purpose
│
└── Buttons
    ├── Call
    └── Message
```

Each element is created using:

```js
document.createElement()
```

and connected using:

```js
appendChild()
```

---

## Step 14 — Add the card to the stack

After building the complete card:

```js
stack.appendChild(card);
```

Now the card becomes part of the `.stack` container.

---

# 🎴 Step 15 — Create the card stack with CSS

The cards use:

```css
position: absolute;
```

This allows cards to overlap each other.

Then `nth-child()` controls how each card looks based on its position:

```css
.note-card:nth-child(1) {
    transform: translateY(0) scale(1);
    opacity: 1;
    z-index: 3;
}

.note-card:nth-child(2) {
    transform: translateY(10px) scale(0.96);
    opacity: 0.7;
    z-index: 2;
}

.note-card:nth-child(3) {
    transform: translateY(20px) scale(0.92);
    opacity: 0.45;
    z-index: 1;
}
```

So:

```text
1st card → Front
2nd card → Middle
3rd card → Back
```

---

# 🔄 Step 16 — Change card order

The Up button takes the first card:

```js
let firstChild = stack.firstElementChild;
```

and moves it to the end:

```js
stack.appendChild(firstChild);
```

Example:

```text
Before:
A
B
C

After Up:
B
C
A
```

The Down button takes the last card:

```js
let lastChild = stack.lastElementChild;
```

and moves it to the beginning:

```js
stack.insertBefore(
    lastChild,
    stack.firstElementChild
);
```

Example:

```text
Before:
A
B
C

After Down:
C
A
B
```

Because the DOM order changes, the CSS `nth-child()` rules automatically apply to the cards in their new positions.

---

# 🎬 Step 17 — Add smooth movement

CSS transitions make the stack movement feel animated:

```css
.note-card {
    transition:
        transform 0.4s ease,
        opacity 0.4s ease;
}
```

Without `transition`, the card would immediately jump to its new position.

---

# 🔁 Step 18 — Refresh the cards after adding a task

After submitting a new task:

```js
stack.innerHTML = "";

showCards();

updateStack();
```

The existing cards are cleared and recreated from the updated LocalStorage data.

This allows the newly created card to appear **without manually refreshing the browser**.

---

# 🧠 Important JavaScript Concepts Used

### DOM Selection

```js
querySelector()
querySelectorAll()
```

### DOM Creation

```js
document.createElement()
```

### DOM Manipulation

```js
appendChild()
append()
insertBefore()
```

### Events

```js
addEventListener()
```

### Form Handling

```js
submit
preventDefault()
reset()
```

### Arrays

```js
push()
forEach()
```

### LocalStorage

```js
localStorage.getItem()
localStorage.setItem()
```

### JSON

```js
JSON.stringify()
JSON.parse()
```

### DOM Ordering

```js
firstElementChild
lastElementChild
```

### CSS/JS Interaction

```js
style.display
style.zIndex
style.transform
style.opacity
```

---

# 🗂️ Data Structure

Each task is stored approximately like this:

```js
{
    imageUrlValue: "https://example.com/photo.jpg",
    fullNameValue: "Fatima Uma",
    homeTownValue: "Singapore",
    purposeValue: "Quick appointment",
    selected: "important"
}
```

Multiple tasks are stored inside an array:

```js
[
    {
        imageUrlValue: "...",
        fullNameValue: "Fatima Uma",
        homeTownValue: "Singapore",
        purposeValue: "Meeting",
        selected: "important"
    },
    {
        imageUrlValue: "...",
        fullNameValue: "Aditya",
        homeTownValue: "Delhi",
        purposeValue: "Follow up",
        selected: "urgent"
    }
]
```

---

# ▶️ How to Run

No framework or build tool is required.

1. Download/clone the project.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser.

For a better development experience, use the **Live Server** extension in VS Code.

---

# 📚 What I Learned From This Project

This project is useful for practicing:

- DOM manipulation
- JavaScript events
- Forms and validation
- Radio buttons
- Dynamic HTML creation
- Arrays and objects
- LocalStorage
- JSON parsing/stringifying
- CSS positioning
- Flexbox
- `nth-child()`
- CSS transitions
- DOM element ordering
- Building a small project without a framework

---

# 🔮 Possible Future Improvements

- Delete a card
- Edit an existing card
- Search cards
- Filter by category
- Color cards using the color buttons
- Add call/message functionality
- Add timestamps
- Add confirmation before deleting
- Add animations when creating/deleting cards
- Add dark mode
- Add export/import functionality
- Add unique IDs to tasks

---

## 👨‍💻 Author

**Aditya Singh**

Built as a JavaScript DOM + LocalStorage practice project.

---

## ⭐ Project Summary

> A beginner-friendly Follow-Up Card Generator that demonstrates how HTML, CSS and Vanilla JavaScript can work together to create, store, display and reorder dynamic UI components.

