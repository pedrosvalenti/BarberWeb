document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

const res = await fetch("http://localhost:3333/api/login", {

    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem("token", data.token);
    alert("Login realizado com sucesso!");
    window.location.href = "/admin.html";
  } else {
    alert(data.error || "Erro ao fazer login");
  }
});
