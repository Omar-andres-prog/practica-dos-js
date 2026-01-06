window.onload = function () {
  cargarNavbar();

  
  if (typeof iniciarTabla === "function") {
    iniciarTabla();
  }
};

function cargarNavbar() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "nav.html", true);

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      document.body.insertAdjacentHTML("afterbegin", xhr.responseText);
      marcarActivo();
    }
  };

  xhr.send();
}

function marcarActivo() {
  const actual = window.location.pathname.split("/").pop();
  const enlaces = document.querySelectorAll("nav a");

  enlaces.forEach(enlace => {
    if (enlace.getAttribute("href") === actual) {
      enlace.classList.add("active");
    }
  });
}
