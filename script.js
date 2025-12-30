addEventListener("mousemove",(e)=>{
    document.body.style.setProperty("--x",e.clientX+"px");
    document.body.style.setProperty("--y",e.clientY+"px");
})
let count=70;
addEventListener("wheel", (event) => {
    if(event.deltaY>0){
        count +=30;
    }
    else if (event.deltaY<=0 && count>130 && count - 20>130){
        count -=30;
    }
    else{
        count=130;
    }
  
  document.body.style.setProperty("--z",count+"px");
});