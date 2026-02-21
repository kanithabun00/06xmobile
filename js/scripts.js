const navElement = document.querySelector('#primaryNav > ul')
const btnElement = document.querySelector('#primaryNav > button')

btnElement.addEventListener('click', () => {
    navElement.classList.toggle('open')
    btnElement.classList.toggle('open')
})