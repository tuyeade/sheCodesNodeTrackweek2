let count = 5;
function countdown(){
    if(count > 0){
        console.log(count);
        count--;
        setTimeout(countdown,1000);
    } else{
        console.log("task done");
    }
}
countdown();