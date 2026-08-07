var main = document.querySelector('#main')
var cursor = document.querySelector('#cursor')

main.addEventListener('mousemove',function(e){
    // main.innerHTML = `${e.clientX}, ${e.clientY}`;
    cursor.style.left=e.x + 'px'
    cursor.style.top=e.y + 'px'
});