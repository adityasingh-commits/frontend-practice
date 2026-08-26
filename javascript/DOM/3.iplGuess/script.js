var arr =[
    {
        team: 'RCB',
        primary: 'red',
        secondary: 'black'
    },
    {
        team: 'CSK',
        primary: 'yellow',
        secondary: 'blue'
    },
    {
        team: 'MI',
        primary: 'blue',
        secondary: 'gold'
    },
    {
        team: 'SRH',
        primary: 'orange',
        secondary: 'black'
    },
    {
        team: 'KKR',
        primary: 'purple',
        secondary: 'gold'
    },
    {
        team: 'DC',
        primary: 'red',
        secondary: 'blue'
    }
]

var h1 = document.querySelector('h1')
var btn = document.querySelector('button')
var main = document.querySelector('main')

btn = addEventListener('click',function(){
    var winner = arr[Math.floor(Math.random()*arr.length)];
    h1.innerHTML = winner.team
    console.log(winner.team)
    h1.style.backgroundColor = winner.secondary
    console.log(winner.secondary)
    h1.style.color = winner.primary
    console.log(winner.primary)
    main.style.backgroundColor = winner.primary

})

