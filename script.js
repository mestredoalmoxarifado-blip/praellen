
function entrar(){
  const senha = document.getElementById("senha").value;
  if(senha === "ellen"){
    document.getElementById("login").style.display="none";
    document.getElementById("site").classList.remove("hidden");
    const musica = document.getElementById("musica");
    if(musica) musica.play().catch(()=>{});
  } else {
    alert("Senha errada 😒");
  }
}

function respostaSim(){
  document.getElementById("resposta").classList.remove("hidden");
}

window.addEventListener("DOMContentLoaded",()=>{
  const nao = document.getElementById("nao");

  document.addEventListener("mousemove", function(e){
    if(!nao) return;
    const rect = nao.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width/2);
    const dy = e.clientY - (rect.top + rect.height/2);
    const dist = Math.sqrt(dx*dx + dy*dy);

    if(dist < 120){
      nao.style.position="absolute";
      nao.style.left = Math.random()*80 + "%";
      nao.style.top = Math.random()*80 + "%";
    }
  });

  function reveal(){
    const imgs = document.querySelectorAll(".fade");
    const trigger = window.innerHeight * 0.85;

    imgs.forEach(img=>{
      const top = img.getBoundingClientRect().top;
      if(top < trigger){
        img.classList.add("show");
      }
    })
  }

  window.addEventListener("scroll", reveal);
});
