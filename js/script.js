const dropdownBtn = document.querySelector('.dropdown-btn');
const dropdownBody = document.querySelector('.dropdown-body');

dropdownBtn.addEventListener('click', ()=>{
  dropdownBody.hidden = !dropdownBody.hidden;

  dropdownBtn.setAttribute('aria-expanded', !dropdownBody.hidden);
})

document.getElementById('year').textContent = new Date().getFullYear();
