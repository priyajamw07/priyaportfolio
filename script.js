
const roles=["AI & ML Enthusiast 🤖","Machine Learning Developer 🚀","Future AI Engineer 👩‍💻"];
let i=0,j=0;
let typing=document.getElementById("typing");

function type(){
    if(i>=roles.length) i=0;
    let current=roles[i];
    typing.textContent=current.slice(0,j++);
    if(j>current.length){
        i++; j=0;
        setTimeout(type,1000);
    }else{
        setTimeout(type,80);
    }
}
type();

// Scroll reveal
const reveals=document.querySelectorAll(".reveal");
window.addEventListener("scroll",()=>{
    reveals.forEach(el=>{
        const rect=el.getBoundingClientRect();
        if(rect.top<window.innerHeight-100){
            el.classList.add("active");
        }
    });
});
