function tarkista(){

    let virhe = document.getElementById("virhe");

    let id = document.getElementById("id").value;
    let salasana = document.getElementById("salasana").value;
    let nimi = document.getElementById("nimi").value;
    let osoite = document.getElementById("osoite").value;
    let maa = document.getElementById("maa").value;
    let posti = document.getElementById("posti").value;
    let email = document.getElementById("email").value;

    // tyhjät kentät
    if(id === "" || salasana === "" || nimi === "" || osoite === "" || maa === "" || posti === "" || email === ""){
        virhe.textContent = "Täytä kaikki pakolliset kentät!";
        return false;
    }

    // käyttäjä id
    if(id.length < 6){
        virhe.textContent = "Käyttäjä ID liian lyhyt!";
        return false;
    }

    // salasana
    let regexSalasana = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@£$€&%#]).{6,}$/;

    if(!regexSalasana.test(salasana)){
        virhe.textContent = "Salasana ei täytä vaatimuksia!";
        return false;
    }

    // postinumero
    let regexPosti = /^[0-9]{5}$/;

    if(!regexPosti.test(posti)){
        virhe.textContent = "Postinumero väärin!";
        return false;
    }

    // sähköposti
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regexEmail.test(email)){
        virhe.textContent = "Sähköposti väärin!";
        return false;
    }

    virhe.textContent = "Lomake OK!";
    return false;
}