const roles = [
  "Web Developer",
  "Java Programmer",
  "AI Enthusiast",
  "Problem Solver"
];

let role = 0;
let char = 0;
let deleting = false;

function typeEffect() {

    const typing =
    document.getElementById("typing");

    let current = roles[role];

    typing.textContent =
    current.substring(0,char);

    if(!deleting){
        char++;

        if(char > current.length){
            deleting = true;
            setTimeout(typeEffect,1000);
            return;
        }
    }
    else{
        char--;

        if(char === 0){
            deleting = false;
            role = (role+1)%roles.length;
        }
    }

    setTimeout(typeEffect,100);
}

typeEffect();