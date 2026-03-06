let x=document.querySelector('.btn-under-hero');
function btns(b){
    x.style.background=b;
}
function colors(colord){
    x.style.color=colord
}
// الانميشن الي تحت الهيدر انميشن الصوره
window.addEventListener('scroll',()=>{
    const content=document.getElementById('animatedcontent');
    const contentposition=content.getBoundingClientRect().top;
    const screenposition= window.innerHeight /1.2;
    if(contentposition<screenposition){
        content.classList.add('show');
    }else{
        content.classList.remove('show')
    }
})

//  sign in تسجيل الدخول
function login(){
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;
    let massage=document.getElementById("massage");
    if(username==="admin"&&password==="123"){
         massage.style.color="Green";
         massage.innerText="تم تسجيل الدخول بنجاح";
    }
    else{
                 massage.style.color="red";
         massage.innerText="اسم المستخدم او كلمه المرور غير صحيحه";

    }
}
let imgsbag=document.getElementById('img-bigs');
let imgsmoll=document.getElementById('img-smolls');

function imges(h){
    imgsbag.src=h;
}
let imgescolor=document.getElementById('imges-colors');
let imgssmollcolor=document.querySelector('imgs-smoll-color');
function colorimg(w){
   imgescolor.src=w;
}
