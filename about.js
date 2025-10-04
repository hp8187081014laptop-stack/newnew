let getStudets = JSON.parse(localStorage.getItem('users'))
console.log(getStudets);

let ava = document.querySelector('.ava')
ava.src = getStudets.img
let gamer = document.querySelector('.gamer')
gamer.innerHTML = ` Grade: ${getStudets.position}`
let names = document.querySelector('.name')
names.innerHTML = ` ${getStudets.names} `
let info = document.querySelector('.info')
info.innerHTML = `${getStudets.group} | ${getStudets.teacherName}`
let coins = document.querySelector('.coins')
coins.innerHTML = getStudets.coins
let kuush = document.querySelector('.energi')
kuush.innerHTML = getStudets.age