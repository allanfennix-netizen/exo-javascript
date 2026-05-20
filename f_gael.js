
function gael (nom, sexe="homme", filiere, age){
    
    console.log(nom+ " est dans la filière "+filiere)

        if (sexe=="homme") {
            console.log(nom+ " est de sexe " +sexe )
        }

        else {
            console.log(nom+ " est de sexe " +sexe )
        }

        if(age<18){
            console.log(nom+ " est encore mineur (" +age+ " ans).");
        }

        else{
            console.log(nom+ " est déjà majeur (" +age+ " ans).");
        }
    
}

gael("Mihary", "femme", "gestion", 25)