
// ==========================================
// HERO DATA
// ==========================================

const heroes = [
    {
        name: "Iron Man",
        power: "Genius intellect, powered armor, flight, and advanced weapons",
        pic: "https://i.pinimg.com/736x/b8/03/47/b8034751cade3ca35d70255bc35f293f.jpg"
    },
    {
        name: "Captain America",
        power: "Superhuman strength, agility, durability, and combat skills",
        pic: "https://i.pinimg.com/736x/c7/d7/bf/c7d7bfe6ba30ba00cf6c3d751ff1a116.jpg"
    },
    {
        name: "Thor",
        power: "Godlike strength, lightning manipulation, and Mjolnir",
        pic: "https://i.pinimg.com/1200x/08/9f/a5/089fa54dc14342c1f03338b261c9a632.jpg"
    },
    {
        name: "Hulk",
        power: "Extreme strength, durability, regeneration, and rage-powered abilities",
        pic: "https://i.pinimg.com/1200x/d8/ed/23/d8ed23b9b16d7bdeefd25396c9ca7d25.jpg"
    },
    {
        name: "Spider-Man",
        power: "Superhuman strength, agility, spider-sense, and wall-crawling",
        pic: "https://i.pinimg.com/736x/55/dc/f7/55dcf75bd59958328cf0a9c16de68369.jpg"
    },
    {
        name: "Doctor Strange",
        power: "Magic, dimensional manipulation, teleportation, and time manipulation",
        pic: "https://i.pinimg.com/1200x/5f/30/8d/5f308d8289c8d8c1003ce443719a7119.jpg"
    },
    {
        name: "Black Panther",
        power: "Enhanced strength, speed, agility, senses, and vibranium suit",
        pic: "https://i.pinimg.com/736x/19/d7/d3/19d7d3a5c00831fbbf3a5bc30b070c5e.jpg"
    },
    {
        name: "Scarlet Witch",
        power: "Chaos magic, telekinesis, reality manipulation, and energy projection",
        pic: "https://i.pinimg.com/736x/08/09/16/08091611e4c6540b3a6906689686449c.jpg"
    },
    {
        name: "Superman",
        power: "Super strength, flight, heat vision, super speed, and durability",
        pic: "https://i.pinimg.com/1200x/6e/98/8e/6e988e03e748ba9259a9e3aaaba1e084.jpg"
    },
    {
        name: "Batman",
        power: "Peak human conditioning, martial arts, intelligence, and technology",
        pic: "https://i.pinimg.com/736x/fc/49/fe/fc49fef80f27f04a24346ece533199e8.jpg"
    },
    {
        name: "Wonder Woman",
        power: "Superhuman strength, speed, durability, combat skills, and divine powers",
        pic: "https://i.pinimg.com/1200x/96/79/91/96799187793cede9bec225fef3286535.jpg"
    },
    {
        name: "The Flash",
        power: "Super speed, Speed Force manipulation, phasing, and time travel",
        pic: "https://i.pinimg.com/1200x/07/6f/b1/076fb122d4d0ad9468ecaf2582ff9246.jpg"
    },
    {
        name: "Aquaman",
        power: "Super strength, underwater abilities, durability, and telepathic control of sea life",
        pic: "https://i.pinimg.com/1200x/39/0d/0a/390d0a97a96de09057438a44489f0237.jpg"
    },
    {
        name: "Cyborg",
        power: "Cybernetic enhancement, super strength, hacking, weapons, and energy projection",
        pic: "https://i.pinimg.com/736x/55/15/8d/55158d05aae8f6c0d0fa5f635889d6ae.jpg"
    }
];


// ==========================================
// DOM ELEMENTS KO EK BAAR SELECT KARO
// ==========================================

const container = document.querySelector(".cards");
const input = document.querySelector(".inp");


// ==========================================
// CARD CREATE KARNE KA FUNCTION
// ==========================================

function createCard(hero) {

    // Main card
    const card = document.createElement("div");
    card.classList.add("card");


    // Hero image
    const img = document.createElement("img");
    img.src = hero.pic;
    img.classList.add("bg-img");


    // Blurred background layer
    const blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");
    blurredLayer.style.backgroundImage = `url(${hero.pic})`;


    // Content container
    const content = document.createElement("div");
    content.classList.add("content");


    // Hero name
    const h3 = document.createElement("h3");
    h3.textContent = hero.name;


    // Hero power
    const p = document.createElement("p");
    p.textContent = hero.power;


    // Content ke andar name aur power
    content.append(h3, p);


    // Card ke andar image, blur aur content
    card.append(img, blurredLayer, content);


    // Ready-made card return kar do
    return card;
}


// ==========================================
// HEROES DISPLAY KARNE KA FUNCTION
// ==========================================

function showHeroes(arr) {

    // Pehle existing cards remove karo
    container.replaceChildren();

    // Har hero ka card create karke container mein add karo
    arr.forEach(hero => {
        container.appendChild(createCard(hero));
    });
}


// ==========================================
// INITIAL DISPLAY
// ==========================================

// Starting mein saare heroes dikhao
showHeroes(heroes);


// ==========================================
// SEARCH
// ==========================================

input.addEventListener("input", () => {

    // User ke input ko lowercase mein convert kar rahe hain
    const searchValue = input.value.toLowerCase().trim();


    // Matching heroes filter karo
    const filteredHeroes = heroes.filter(hero =>
        hero.name.toLowerCase().includes(searchValue)
    );


    // Filtered heroes display karo
    showHeroes(filteredHeroes);
});

