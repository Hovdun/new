const form = document.querySelector('.contactForm__form');
const nameInput = document.querySelector('#name')
const mailInput = document.querySelector('#mail')

class Validator {
  constructor(name,mail){
    this.name = name;
    this.mail = mail;
  }
}
const validation = new Validator('name', 'mail');

let isNameValid = false;
let isMailValid = false;

const checkName = () => {
validation.name = nameInput.value
if(nameInput.value === ''){
  creatError(nameInput, 'Cannot be empty!')
}else{
  removeError(nameInput)
   isNameValid = true;

}
}
const checkMail = () => {
  validation.mail = mailInput.value
  if(mailInput.value === ''){
    creatError(mailInput, 'Cannot be empty!')
  }else{
    removeError(mailInput)
  }


 function isMail(){
    return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(mailInput.value);
  }; 
  
  if(mailInput.value !== ""){
    if(!isMail()){
      creatError(mailInput, 'Invalid Email!')
    }else{
      removeError(mailInput)
       isMailValid = true;

    }
  }
  }

document.addEventListener("DOMContentLoaded", function () {
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      checkName()
      checkMail()
      if(isMailValid && isNameValid){
        clearForm()

      }

    })

  }
}
)

const clearForm = () =>{
  nameInput.value = '';
  mailInput.value = '';
   isNameValid = false;
   isMailValid = false;
}

const creatError = (input, message) =>{
  const parent = input.parentNode;
  const error = document.createElement('div')
  error.className='error';
  error.innerHTML = message;
  if(parent.querySelector('.error')){
    return
  }else{
    parent.appendChild(error)
  }
}
const removeError = (input) => {
  const parent = input.parentNode;
  const error = parent.querySelector('.error');
  if(error){
    error.remove()

  }
  
}