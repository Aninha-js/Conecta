import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const btnCadastro =
document.getElementById("btnCadastro");

btnCadastro.addEventListener(
"click",
() => {

    const email =
    document.getElementById("email").value;

    const senha =
    document.getElementById("senha").value;

    const confirmarSenha =
    document.getElementById("confirmarSenha").value;

    if(
        email === "" ||
        senha === "" ||
        confirmarSenha === ""
    ){
        alert("Preencha todos os campos");
        return;
    }

    if(senha !== confirmarSenha){
        alert("As senhas não coincidem");
        return;
    }

    if(senha.length < 6){
        alert("A senha deve ter pelo menos 6 caracteres");
        return;
    }

    createUserWithEmailAndPassword(
        auth,
        email,
        senha
    )
    .then(() => {

        alert("Conta criada com sucesso!");

        window.location.href =
        "login.html";

    })
    .catch((erro) => {

        if(
            erro.code ===
            "auth/email-already-in-use"
        ){
            alert("Este email já está cadastrado");
        }
        else{
            alert(
                "Erro: " +
                erro.message
            );
        }

    });

});