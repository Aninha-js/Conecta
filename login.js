import { auth } from "./firebase.js";

import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const botao = document.getElementById("btnLogin");

botao.addEventListener("click", () => {

  const email =
  document.getElementById("email").value;

  const senha =
  document.getElementById("senha").value;

  signInWithEmailAndPassword(
    auth,
    email,
    senha
  )
  .then(() => {

    alert("Login realizado!");

    window.location.href =
    "sistema.html";

  })
  .catch((erro) => {

    alert(
      "Erro: " + erro.message
    );

  });

});