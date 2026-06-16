const btn = document.getElementById('btn');
const msg = document.getElementById('msg');
const btn2 = document.getElementById('btn2');
const msg2 = document.getElementById('msg2');


btn.addEventListener('click', function(){
msg.innerText= 'Bem-vindo(a) ao meu cartão';
})

btn2.addEventListener('click', function(){
msg2.innerText= 'Agora Aprendi';
})