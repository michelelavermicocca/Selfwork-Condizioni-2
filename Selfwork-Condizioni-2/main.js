let temperatura = prompt("Inserire la temperatura in gradi celsius:");

if (temperatura < 20) {
    console.log("Non ci sono più le mezze stagioni");
} else if (temperatura >= 30) {
    console.log("Lu mare, lu sole, lu ientu");
} else if (temperatura < 30) {
    console.log("Mi dia una peroni sudata");
} else if (temperatura < 0) {
    console.log("Non è tanto il freddo quanto l'umidità");
} else if (temperatura < 10) {
    console.log("Copriti...ancora ti raffreddi");
}

let giudizio;

switch (true) {
    case temperatura < 20:
        giudizio ="Non ci sono più le mezze stagioni";
        break;
    case temperatura >= 30:
        giudizio ="Lu mare, lu sole, lu ientu";
        break;
    case temperatura < 30:
        giudizio =" Mi dia una peroni sudata";
        break;
    case temperatura < 0:
        giudizio ="Non è tanto il freddo quanto l'umidità";
        break;
    case temperatura < 10:
        giudizio ="Copriti...ancora ti raffreddi";
        break;
}

console.log(giudizio);