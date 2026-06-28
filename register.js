lucide.createIcons();

/* ===========================
   Mostrar / ocultar senha
=========================== */

function togglePassword(inputId, iconId){

    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);

    icon.addEventListener("click", () => {

        if(input.type === "password"){
            input.type = "text";
            icon.setAttribute("data-lucide","eye-off");
        }else{
            input.type = "password";
            icon.setAttribute("data-lucide","eye");
        }

        lucide.createIcons();

        togglePassword(inputId, iconId);

    }, { once:true });

}

togglePassword("password","togglePassword");
togglePassword("confirmPassword","toggleConfirm");


/* ===========================
   Validação da senha
=========================== */

const password = document.getElementById("password");

const lengthRule = document.getElementById("rule-length");
const upperRule = document.getElementById("rule-upper");
const lowerRule = document.getElementById("rule-lower");
const specialRule = document.getElementById("rule-special");

password.addEventListener("input", () => {

    const value = password.value;

    check(lengthRule, value.length >= 10 && value.length <= 32);

    check(upperRule, /[A-Z]/.test(value));

    check(lowerRule, /[a-z]/.test(value));

    check(specialRule, /[^A-Za-z0-9]/.test(value));

});

function check(element, valid){

    if(valid){
        element.classList.add("valid");
        element.innerHTML = "✔ " + element.textContent.substring(2);
    }else{
        element.classList.remove("valid");
        element.innerHTML = "✖ " + element.textContent.substring(2);
    }

}


/* ===========================
   Upload
=========================== */

document.querySelectorAll(".upload-card input").forEach(input=>{

    input.addEventListener("change",()=>{

        if(input.files.length){

            input.parentElement.querySelector("p").textContent = input.files[0].name;

        }

    });

});