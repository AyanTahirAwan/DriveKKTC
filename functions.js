const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

next.addEventListener("click", function(){

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

});

prev.addEventListener("click", function(){

    currentSlide--;

    if(currentSlide < 0){
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

});



const D1slides = document.querySelectorAll(".d1slide")
const D1prev = document.querySelector(".D1prev")
const D1next = document.querySelector(".D1next")

let d1currentslide=0;

function showD1Slides(index){
    D1slides.forEach(d1slide=>{ d1slide.classList.remove("active");});
    D1slides[index].classList.add("active");
}

D1next.addEventListener("click", function(){
    d1currentslide++;
    if (d1currentslide>= D1slides.length) { d1currentslide = 0; }
    showD1Slides(d1currentslide);
})

D1prev.addEventListener("click",function(){
    d1currentslide--;
    if (d1currentslide<0){ d1currentslide =D1slides.length - 1; }
    showD1Slides(d1currentslide);
})


const D2slides = document.querySelectorAll(".d2slide")
const D2prev = document.querySelector(".D2prev")
const D2next = document.querySelector(".D2next")

let d2currentslide=0;

function showD2Slides(index){
    D2slides.forEach(d2slide=>{ d2slide.classList.remove("active");});
    D2slides[index].classList.add("active");
}

D2next.addEventListener("click", function(){
    d2currentslide++;
    if (d2currentslide>= D2slides.length) { d2currentslide = 0; }
    showD2Slides(d2currentslide);
})

D2prev.addEventListener("click",function(){
    d2currentslide--;
    if (d2currentslide<0){ d2currentslide =D2slides.length - 1; }
    showD2Slides(d2currentslide);
})



const D3slides = document.querySelectorAll(".d3slide")
const D3prev = document.querySelector(".D3prev")
const D3next = document.querySelector(".D3next")

let d3currentslide=0;

function showD3Slides(index){
    D3slides.forEach(d3slide=>{ d3slide.classList.remove("active");});
    D3slides[index].classList.add("active");
}

D3next.addEventListener("click", function(){
    d3currentslide++;
    if (d3currentslide>= D3slides.length) { d3currentslide = 0; }
    showD3Slides(d3currentslide);
})

D3prev.addEventListener("click",function(){
    d3currentslide--;
    if (d3currentslide<0){ d3currentslide =D3slides.length - 1; }
    showD3Slides(d3currentslide);
})


const D4slides = document.querySelectorAll(".d4slide")
const D4prev = document.querySelector(".D4prev")
const D4next = document.querySelector(".D4next")

let d4currentslide=0;

function showD4Slides(index){
    D4slides.forEach(d4slide=>{ d4slide.classList.remove("active");});
    D4slides[index].classList.add("active");
}

D4next.addEventListener("click", function(){
    d4currentslide++;
    if (d4currentslide>= D4slides.length) { d4currentslide = 0; }
    showD4Slides(d4currentslide);
})

D4prev.addEventListener("click",function(){
    d4currentslide--;
    if (d4currentslide<0){ d4currentslide =D4slides.length - 1; }
    showD4Slides(d4currentslide);
})



const D5slides = document.querySelectorAll(".d5slide");
const D5prev = document.querySelector(".D5prev");
const D5next = document.querySelector(".D5next");

let d5currentslide = 0;

function showD5Slides(index) {
    D5slides.forEach(d5slide => {
        d5slide.classList.remove("active");
    });

    D5slides[index].classList.add("active");
}

D5next.addEventListener("click", function () {
    d5currentslide++;

    if (d5currentslide >= D5slides.length) {
        d5currentslide = 0;
    }

    showD5Slides(d5currentslide);
});

D5prev.addEventListener("click", function () {
    d5currentslide--;

    if (d5currentslide < 0) {
        d5currentslide = D5slides.length - 1;
    }

    showD5Slides(d5currentslide);
});



function scrolltoSection(sectionId) {
    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}