const head = document.querySelector('h2')
const click = document.querySelector('button')

let coins = 0

click.addEventListener('click', function(){
    coins += 1
    head.textContent = `You added more ${coins}`
})