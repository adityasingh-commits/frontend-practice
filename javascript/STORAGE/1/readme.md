# 🌗 Dark / Light Theme Toggle

A simple **Dark Mode / Light Mode Theme Toggle** project built using **HTML, CSS and JavaScript**.

Is project ka main purpose JavaScript ke through **DOM manipulation, `localStorage`, browser system theme detection aur event handling** ko practically samajhna hai.

---

## 🚀 Features

* 🌙 Dark Mode
* ☀️ Light Mode
* 🖥️ System theme detection
* 💾 Theme preference `localStorage` me save hoti hai
* 🔄 Page refresh ke baad bhi selected theme maintain rehti hai
* ⚡ System theme change detect kar sakta hai
* 👤 User ki manually selected theme ko priority di jaati hai

---

## 🧠 Project Kaise Work Karta Hai?

Is project me theme ko control karne ke liye hum `<body>` par CSS classes use kar rahe hain:

```js
document.body.classList.add("dark");
```

ya:

```js
document.body.classList.add("light");
```

CSS me `.dark` aur `.light` classes ke according website ka appearance change hota hai.

---

# 📁 Project Structure

```text
theme-toggle/
│
├── index.html
├── style.css
└── script.js
```

### `index.html`

Website ka basic structure aur theme toggle button contain karta hai.

### `style.css`

Dark aur Light theme ke styles define karta hai.

### `script.js`

Theme switching, system preference detection aur `localStorage` ka logic handle karta hai.

---

# ⚙️ JavaScript Concepts Used

## 1. `querySelector()`

HTML elements ko JavaScript se select karne ke liye:

```js
const btn = document.querySelector("button");
```

Yaha hum button ko select kar rahe hain taaki uske upar event listener laga sakein.

---

## 2. `classList`

Element ki CSS classes ko JavaScript se control karne ke liye:

```js
document.body.classList.add("dark");
```

Class remove karne ke liye:

```js
document.body.classList.remove("light");
```

Aur check karne ke liye:

```js
document.body.classList.contains("dark");
```

---

# 🖱️ 3. `addEventListener()`

Button par click detect karne ke liye:

```js
btn.addEventListener("click", function() {
    // theme change logic
});
```

Jab user button click karta hai, function execute hota hai.

---

# 💾 4. `localStorage`

User ki theme preference ko browser me save karne ke liye `localStorage` use kiya gaya hai.

Theme save karna:

```js
localStorage.setItem("theme", "dark");
```

Theme retrieve karna:

```js
localStorage.getItem("theme");
```

### Iska fayda kya hai?

Agar user ne:

```text
Dark Mode
```

select kiya aur page refresh kar diya, to website phir se Light Mode me nahi jayegi.

Browser saved value:

```text
theme = dark
```

read karega aur Dark Mode apply karega.

---

# 🖥️ 5. System Theme Detect Karna

Browser ki help se hum check kar sakte hain ki user's operating system Dark Mode use kar raha hai ya Light Mode.

```js
window.matchMedia("(prefers-color-scheme: dark)")
```

Agar:

```js
.matches === true
```

to system Dark Mode use kar raha hai.

Agar:

```js
.matches === false
```

to system Light Mode use kar raha hai.

---

# 🔄 6. System Theme Change Detect Karna

Agar user apne computer ki theme change karta hai, browser `change` event trigger kar sakta hai:

```js
darkModeQuery.addEventListener("change", function() {
    // theme change logic
});
```

Lekin yaha ek important concept hai.

---

# ⭐ User Preference vs System Preference

Project me hum **user preference ko system preference se higher priority** dete hain.

Priority:

```text
User's Manual Choice
        ↓
System Preference
```

### Example 1

System:

```text
Dark
```

User ne kabhi theme select nahi ki:

```text
Website → Dark
```

Website system preference follow karegi.

---

### Example 2

System:

```text
Dark
```

User manually select karta hai:

```text
Light
```

Ab:

```text
Website → Light
localStorage → "light"
```

Agar baad me system Dark ho jaye:

```text
System → Dark
User Preference → Light

Website → Light
```

User ki manually selected theme ko system override nahi karega.

---

# 🔁 Complete Flow

Project ka complete logic:

```text
                 PAGE LOAD
                     │
                     ▼
             localStorage check
                     │
             ┌───────┴───────┐
             │               │
       Theme saved?       No theme
             │               │
             ▼               ▼
       Saved theme      System theme
          apply             check
             │               │
             └───────┬───────┘
                     ▼
                Theme applied
                     │
                     ▼
                User clicks
                  button
                     │
                     ▼
              Dark ↔ Light
                     │
                     ▼
               Save in
              localStorage
```

---

# 🧩 Important Functions

## `applyTheme()`

Theme ko actually apply karne ke liye:

```js
function applyTheme(theme) {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(theme);
}
```

Is function ka benefit ye hai ki hume baar-baar:

```js
classList.add()
classList.remove()
```

repeat nahi karna padta.

---

## `getSystemTheme()`

System ka current theme determine karta hai:

```js
function getSystemTheme() {
    if (darkModeQuery.matches) {
        return "dark";
    }

    return "light";
}
```

---

# 🛠️ Technologies Used

* **HTML5** — Page structure
* **CSS3** — Dark/Light theme styling
* **JavaScript** — Theme logic and DOM manipulation
* **Browser LocalStorage** — User preference save karne ke liye
* **Media Query API** — System theme detect karne ke liye

---

# 📚 What I Learned

Is project ko banate waqt maine ye JavaScript concepts practice kiye:

* DOM Selection
* DOM Manipulation
* `classList`
* `classList.add()`
* `classList.remove()`
* `classList.contains()`
* Event Listeners
* `if / else`
* Functions
* `localStorage`
* `window.matchMedia()`
* Browser events
* Conditional logic

---

# 💡 Future Improvements

Project ko aur advanced banane ke liye:

* [ ] Theme toggle icon add karna
* [ ] Smooth theme transition
* [ ] Multiple themes add karna
* [ ] Theme preference ko React Context me manage karna
* [ ] CSS variables ka use karna
* [ ] Toggle switch animation
* [ ] System / Light / Dark — three-mode selector banana

Example:

```text
┌─────────────────────────┐
│ Theme                   │
│                         │
│ ○ System                │
│ ○ Light                 │
│ ● Dark                  │
└─────────────────────────┘
```

---

# 🎯 Project Goal

Ye project ek small JavaScript project hai, lekin isme ek real-world website feature implement kiya gaya hai.

Main goal sirf **Dark Mode banana** nahi tha, balki ye samajhna tha ki:

> **User preference ko store kaise karein, browser/system preference kaise detect karein, aur DOM ko dynamically kaise update karein.**

Ye concepts future me **React applications**, especially **theme systems, state management aur user preferences** implement karte waqt kaafi useful honge.

---

## 👨‍💻 Author

**Aditya Singh**

Built as a JavaScript DOM practice project.
