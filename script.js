const box = document.getElementById('slider');
const btnBack = document.getElementById('prev');
const btnNext = document.getElementById('next');



btnNext.onclick = function(){
  box.scrollLeft += 300;
};

btnBack.onclick = function(){
  box.scrollLeft -= 300;
};