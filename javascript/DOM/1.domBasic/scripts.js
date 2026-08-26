//DOM 4 Pillars
// - selection of an Element
//      - querySelector -- will target 1st element
//      - getElementById
//      - querySelectorAll -- will target all the element mentioned
// - chnaging of html
//      - innerHTML
//      - textContent
// - changing of CSS
// - event listeners

    var h1 = document.querySelector('h1');  //select the element
    var h1 = document.getElementById('hero');  // this will also select element but using id 
    var button = document.querySelector('button'); 
    
    button.addEventListener('click', function(){
       
        h1.innerHTML='I am Batman';  // make changes in html of the selected element
        h1.style.color = 'red';   // make changes in css of the selected element
    })
    
