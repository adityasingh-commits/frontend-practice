var btn = document.querySelector('#btn')
var fileip = document.querySelector('#fileip')
btn.addEventListener('click', function(key){
    fileip.click();
})
fileip.addEventListener('change',function(dets){
    const file = dets.target.files[0];
    if(file){
        btn.textContent = file.name;
    }
})