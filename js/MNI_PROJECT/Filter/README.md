# 🦸 Superhero Search Cards

A simple and interactive **Superhero Search Card UI** built using **HTML, CSS, JavaScript, and Tailwind CSS**.

The project dynamically generates superhero cards from a JavaScript array and provides a real-time search feature to filter heroes by name.

---

## 🚀 Features

* 🦸 MCU and DC superhero data
* 🖼️ Dynamic image-based superhero cards
* ✨ Blurred image overlay effect
* 🔎 Real-time superhero search
* 📱 Responsive-friendly layout
* ⚡ Cards generated dynamically using JavaScript `createElement()`
* 🎨 Tailwind CSS utilities for layout and input styling
* 🧹 Optimized DOM manipulation
* 🔤 Case-insensitive search
* 🔍 Partial-name search using `includes()`

---

## 🛠️ Technologies Used

| Technology   | Purpose                                |
| ------------ | -------------------------------------- |
| HTML5        | Page structure                         |
| CSS3         | Card design and blur effects           |
| JavaScript   | Dynamic cards and search functionality |
| Tailwind CSS | Utility-based styling                  |
| DOM API      | Dynamic element creation               |

---

## 📂 Project Structure

```text
Superhero-Search-Cards/
│
├── index.html
├── style.css
├── scriptR.js
├── scriptO.js
└── README.md
```

### JavaScript Files

* **`scriptR.js`** → Original/learning version with detailed DOM manipulation.
* **`scriptO.js`** → Optimized version with cleaner DOM handling and reusable functions.

---

## 🎨 Project Preview

### Main Interface

> Add your project screenshot here.



**Screenshot:**

<!-- Add image below -->

![Main Interface](./images/main-interface.png)

---

### 🔎 Search Functionality

> Add a screenshot showing the search functionality here.


**Screenshot:**

<!-- Add image below -->

![Search Functionality](./images/search-demo.png)

---

### 🦸 Hero Card Design

> Add a close-up screenshot of one or more hero cards here.


**Screenshot:**

<!-- Add image below -->

![Hero Card](./images/hero-card.png)

---

## ⚙️ How It Works

### 1. Hero Data

All superhero information is stored inside a JavaScript array of objects.

```js
const heroes = [
    {
        name: "Iron Man",
        power: "Genius intellect, powered armor, flight...",
        pic: "image-url"
    }
];
```

Each superhero contains three properties:

```text
name
  ↓
Hero's name

power
  ↓
Hero's abilities

pic
  ↓
Hero's image URL
```

---

### 2. Dynamic Card Creation

Instead of manually writing every card in HTML, JavaScript creates them dynamically using:

```js
document.createElement()
```

The basic structure generated is:

```html
<div class="card">

    <img class="bg-img">

    <div class="blurred-layer"></div>

    <div class="content">
        <h3>Hero Name</h3>
        <p>Hero Power</p>
    </div>

</div>
```

---

### 3. Blurred Image Effect

The same hero image is used as the background of the blurred layer:

```js
blurredLayer.style.backgroundImage = `url(${hero.pic})`;
```

CSS then applies:

```css
filter: blur(10px);
```

along with a gradient mask to create the fading blur effect at the bottom of the card.

---

### 4. Search Functionality

The search input listens for the `input` event:

```js
input.addEventListener("input", () => {
    // Search logic
});
```

The hero array is filtered according to the user's search:

```js
const filteredHeroes = heroes.filter(hero =>
    hero.name.toLowerCase().includes(searchValue)
);
```

Because `includes()` is used, the user can search for a **partial name**.

For example:

```text
Search: man

Results:
Iron Man
Batman
```

---

## 🔄 Application Flow

```text
              HERO ARRAY
                   │
                   ▼
          ┌─────────────────┐
          │   showHeroes()  │
          └────────┬────────┘
                   │
                   ▼
          ┌─────────────────┐
          │   createCard()  │
          └────────┬────────┘
                   │
                   ▼
             Create DOM
              Elements
                   │
                   ▼
             Hero Card
                   │
                   ▼
            Cards Container
                   │
                   ▼
              Display UI


USER SEARCH
     │
     ▼
Input Event
     │
     ▼
Filter Heroes
     │
     ▼
Matched Heroes
     │
     ▼
Create New Cards
     │
     ▼
Update UI
```

---

## 💻 Running the Project

Since this project uses the **Tailwind CSS Browser CDN**, you don't need to install Tailwind separately.

Simply open:

```text
index.html
```

in your browser.

> **Note:** An internet connection is required for Tailwind CSS and the externally hosted superhero images.

---



## 🧠 What I Learned

This project helped me practice:

* JavaScript Arrays
* Objects
* `forEach()`
* `filter()`
* Arrow functions
* DOM manipulation
* `document.createElement()`
* `appendChild()`
* `append()`
* Event listeners
* `input` events
* `querySelector()`
* Dynamic UI generation
* Search/filter functionality
* CSS positioning
* CSS blur effects
* CSS masks
* Tailwind CSS utility classes

---

## 🔮 Future Improvements

Possible improvements for the project:

* [ ] Add MCU/DC category filters
* [ ] Add a superhero details modal
* [ ] Add favorite superheroes
* [ ] Add sorting functionality
* [ ] Add loading animation
* [ ] Add "No heroes found" message
* [ ] Add more superheroes
* [ ] Add responsive mobile layout
* [ ] Add dark/light theme
* [ ] Add pagination
* [ ] Use a superhero API instead of static data
* [ ] Add animations when cards appear
* [ ] Add debounce to the search input

---

## 👨‍💻 Author

**Aditya Singh**

Built as a JavaScript DOM manipulation and search-filtering practice project.

---

## ⭐ If You Like This Project

Feel free to fork the project, experiment with the card design, and add your own superheroes or features.
