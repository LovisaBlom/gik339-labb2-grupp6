const checkbox = document.getElementById('divStyle');
const textfields = document.getElementsByClassName('textfield');
const button = document.querySelector('button');
const div = document.getElementById('div');

const colorInput = document.getElementById('color');

function handleInput(e) { //Rad 8-16 uppgift 5
    console.log(e.traget);

    const inputId = e.target.id; 

    if (inputId === 'content') {
        div.innerHTML = e.target.value; 
    }
}
for (let i = 0; i <textfields.length; i++){ // Rad 17-26 uppgift 6
    textfields[i].addEventListener('input', handleInput);
}

checkbox.addEventListener('change', function (){
    div.style.backgroundColor = colorInput.value; });

    button.addEventListener('click', function(){
        div.remove();
    });