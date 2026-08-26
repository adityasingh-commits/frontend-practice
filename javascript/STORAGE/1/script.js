// ======================================================
// 🌗 DARK / LIGHT THEME SYSTEM
// ======================================================


// ------------------------------------------------------
// 1️⃣ System ka preferred theme check karna
// ------------------------------------------------------

// window.matchMedia() browser se check karta hai ki
// user ke operating system / browser me dark mode enabled hai ya nahi.
//
// matches === true  → System Dark Mode
// matches === false → System Light Mode
const darkModeQuery = window.matchMedia(
    "(prefers-color-scheme: dark)"
);


// ------------------------------------------------------
// 2️⃣ Theme ko body par apply karne wala function
// ------------------------------------------------------

// Ye function ek theme receive karega:
// "dark" ya "light"
//
// Phir body par wahi class add karega aur
// doosri class ko remove karega.

function applyTheme(theme) {

    // Pehle dono classes remove kar dete hain.
    // Isse ek time par sirf ek theme active rahegi.
    document.body.classList.remove("dark", "light");

    // Ab required theme ki class add kar do.
    document.body.classList.add(theme);
}


// ------------------------------------------------------
// 3️⃣ System theme detect karna
// ------------------------------------------------------

// Agar system dark mode me hai → "dark"
// warna → "light"

function getSystemTheme() {

    if (darkModeQuery.matches) {
        return "dark";
    }

    return "light";
}


// ------------------------------------------------------
// 4️⃣ Page load hone par theme decide karna
// ------------------------------------------------------

// Sabse pehle localStorage check karenge.
//
// Agar user ne pehle manually theme select ki hai,
// to wahi theme use hogi.
//
// Agar localStorage me kuch nahi hai,
// to system ki theme follow hogi.

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {

    // User ki previously saved preference
    // ko apply karo.
    applyTheme(savedTheme);

} else {

    // User ne koi preference save nahi ki hai,
    // isliye system theme follow karo.
    applyTheme(getSystemTheme());
}


// ------------------------------------------------------
// 5️⃣ Button ko select karna
// ------------------------------------------------------

const btn = document.querySelector("button");


// ------------------------------------------------------
// 6️⃣ Theme toggle button
// ------------------------------------------------------

btn.addEventListener("click", function () {

    // Current theme check karo.
    const currentTheme = document.body.classList.contains("dark")
        ? "dark"
        : "light";


    // Agar current theme dark hai,
    // to light kar do.
    //
    // Agar current theme light hai,
    // to dark kar do.
    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";


    // New theme ko body par apply karo.
    applyTheme(newTheme);


    // User ki choice ko localStorage me save karo.
    //
    // Iska fayda:
    // Page refresh hone ke baad bhi
    // user's selected theme remember rahegi.
    localStorage.setItem("theme", newTheme);
});


// ------------------------------------------------------
// 7️⃣ System theme change detect karna
// ------------------------------------------------------

// Example:
//
// Pehle:
// System → Light
//
// Baad me:
// System → Dark
//
// Browser "change" event trigger karega.

darkModeQuery.addEventListener("change", function () {

    // IMPORTANT:
    //
    // Agar user ne manually theme select kar rakhi hai,
    // to system change hone par us preference ko
    // overwrite nahi karna chahiye.

    const savedTheme = localStorage.getItem("theme");


    // Agar savedTheme nahi hai,
    // iska matlab user ne manually koi theme select
    // nahi ki hai.
    //
    // Is case me system theme follow karo.

    if (!savedTheme) {
        applyTheme(getSystemTheme());
    }
});