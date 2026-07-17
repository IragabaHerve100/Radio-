let installPrompt;

const installBtn = document.getElementById("installBtn");


window.addEventListener("beforeinstallprompt", (event)=>{

    event.preventDefault();

    installPrompt = event;

    installBtn.style.display="block";

});


installBtn.addEventListener("click", async ()=>{

    if(installPrompt){

        installPrompt.prompt();

        const result = await installPrompt.userChoice;

        console.log(result);

        installPrompt=null;

        installBtn.style.display="none";

    }

});