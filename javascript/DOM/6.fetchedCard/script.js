const users = [
  {
    name: "Emma Johnson",
    description: "Frontend Developer",
    tax: "18%",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Liam Anderson",
    description: "UI/UX Designer",
    tax: "12%",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Sophia Martinez",
    description: "Digital Marketing Specialist ",
    tax: "15%",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Noah Williams",
    description: "Software Engineer ",
    tax: "20%",
    image: "https://randomuser.me/api/portraits/men/75.jpg"
  },
  {
    name: "Olivia Brown",
    description: "Project Manager ",
    tax: "10%",
    image: "https://randomuser.me/api/portraits/women/25.jpg"
  }
];
var sum = ''
users.forEach(function(elem){
    sum = sum + `
        <div class="card">
            <img src="${elem.image}" alt="">
            <h3>${elem.name}</h3>
            <h4>${elem.description}</h4>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo, tempora.</p>
        </div>
    `
})

var main = document.querySelector('main')
main.innerHTML= sum