document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); 

    
    alert("Inicio de sesión exitoso ");
    
    
    window.location.href = "../index.html";
  });
});
