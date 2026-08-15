var grow = 0;

var btn  = document.querySelector('button')
var h1 = document.querySelector('h1')
var inner = document.querySelector('.inner')


btn.addEventListener('click',function(){
    btn.style.pointerEvents = 'none'

    var num = 50+Math.floor(Math.random()*50);


    var dwn= setInterval(()=>{
        grow++;
        h1.innerHTML = grow+'%';
        inner.style.width = grow+'%'
    },num);



    setTimeout(()=>{
        clearInterval(dwn);
        btn.innerHTML = 'Downloaded'
        btn.style.opacity = '50%'
        console.log('Downloaded in',num/10,'sec');
    },num*100);
})