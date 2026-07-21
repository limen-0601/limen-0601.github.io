/* =========================
PHOTO CHANGE SYSTEM
========================= */


let photoIndex = {};



function changePhoto(id, photos){


    if(photoIndex[id] === undefined){

        photoIndex[id] = 0;

    }


    photoIndex[id]++;


    if(photoIndex[id] >= photos.length){

        photoIndex[id] = 0;

    }



    let image=document.getElementById(id);



    image.classList.remove("photo-change");


    void image.offsetWidth;


    image.src=photos[photoIndex[id]];


    image.classList.add("photo-change");



    updateDots(id);

}







/* =========================
CREATE DOTS
========================= */


function createDots(id, number){


    let dotBox=document.getElementById(
        id.replace("-photo","-dots")
    );


    if(!dotBox)return;



    if(number<=1){

        dotBox.innerHTML="";

        return;

    }



    dotBox.innerHTML="";



    for(let i=0;i<number;i++){


        let dot=document.createElement("span");


        dot.className="dot";



        if(i===0){

            dot.classList.add("active");

        }


        dotBox.appendChild(dot);


    }


}







function updateDots(id){


    let dotBox=document.getElementById(
        id.replace("-photo","-dots")
    );


    if(!dotBox)return;



    let dots=dotBox.querySelectorAll(".dot");



    dots.forEach((dot,index)=>{


        dot.classList.remove("active");



        if(index===photoIndex[id]){


            dot.classList.add("active");

        }


    });


}








/* =========================
PAGE LOAD
CREATE ALL DOTS
========================= */


window.addEventListener("load",()=>{


    // Experience

    createDots("pal-photo",3);

    createDots("chinese-photo",3);

    createDots("practicum-photo",3);

    createDots("harmonica-photo",4);

    createDots("prefect-photo",3);

    createDots("miaohui-photo",2);



    // Achievement

    createDots("matrix-photo",1);

    createDots("iot-photo",2);

    createDots("debate-photo",2);

    createDots("camp-photo",2);

    createDots("activity-photo",5);


});










/* =========================
ABOUT ANIMATION
========================= */


const aboutSection=document.querySelector("#about");


window.addEventListener("scroll",()=>{


if(
aboutSection &&
aboutSection.getBoundingClientRect().top
<
window.innerHeight-200
){



let photo=document.querySelector(".about-photo");


if(photo){

photo.classList.add("show");

}



setTimeout(()=>{

document.querySelector(".about-text h1")
?.classList.add("show");


},300);



setTimeout(()=>{

document.querySelector(".about-text h3")
?.classList.add("show");


},600);



setTimeout(()=>{

document.querySelector(".intro-text")
?.classList.add("show");


},900);




document.querySelectorAll(".skill")
.forEach((skill,index)=>{


setTimeout(()=>{

skill.classList.add("show");


},1200+index*200);


});



}


});










/* =========================
EDUCATION ANIMATION
========================= */


const eduCards=document.querySelectorAll(".edu-card");



window.addEventListener("scroll",()=>{


eduCards.forEach((card,index)=>{


let position=card.getBoundingClientRect().top;



if(position < window.innerHeight-150){


setTimeout(()=>{

card.classList.add("show");


},index*400);


}


});


});









/* =========================
EXPERIENCE ANIMATION
========================= */


const experienceCards=
document.querySelectorAll(".flash-card");



window.addEventListener("scroll",()=>{


experienceCards.forEach((card,index)=>{


let position=
card.getBoundingClientRect().top;



if(position < window.innerHeight-120){



setTimeout(()=>{


card.classList.add("show");


},index*200);



}



});


});











/* =========================
ACHIEVEMENT ANIMATION
========================= */


const achievementCards=
document.querySelectorAll(".achievement-item");



window.addEventListener("scroll",()=>{


achievementCards.forEach((card,index)=>{


let position=
card.getBoundingClientRect().top;



if(position < window.innerHeight-120){



setTimeout(()=>{


card.classList.add("show");


},index*200);



}



});


});










/* =========================
ACHIEVEMENT HORIZONTAL SCROLL
========================= */


function scrollAchievement(amount){


const timeline=
document.querySelector(".achievement-timeline");



if(timeline){


timeline.scrollLeft += amount;


}


}
/* =========================
CONTACT ANIMATION
========================= */


const contactSection = document.querySelector("#contact");


window.addEventListener("scroll",()=>{


    if(contactSection){


        let position =
        contactSection.getBoundingClientRect().top;



        if(position < window.innerHeight - 150){



            const card =
            document.querySelector(".name-card");


            const left =
            document.querySelector(".name-left");


            const right =
            document.querySelector(".name-right");



            if(card){

                card.classList.add("show");

            }



            setTimeout(()=>{


                if(left){

                    left.classList.add("show");

                }


            },300);



            setTimeout(()=>{


                if(right){

                    right.classList.add("show");

                }


            },600);



        }


    }


});