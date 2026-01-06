// denne funksjonen tar in id-en til ett element sjekker om .style.display er 'none' eller 'block' og så endrer det til det motsatte
function showInnerHTMLElement(elementID){
    
    if (document.getElementById(elementID).style.display == 'none'){
        document.getElementById(elementID).style.display = 'block'

    } else if (document.getElementById(elementID).style.display == 'block'){
        document.getElementById(elementID).style.display = 'none'
    }

}

// objekte som inneholder lister med hva som mangler i de forskellige rommende
let missingItems = {
    kitchen : [],
    bathroom : [],
    hobbyroom : []
}


// denne funksjonen finner text input-et og tall input-et til et rom også legger det til i elementet(array) som deler navn med rommet i objektet som heter missingItems
function appendToRoomMissinglist(room) {

    // lager en variabel som inneholder strengen som skal legges til listen
    itemAddedToMissingList = document.getElementById(`${room}TextEntry`).value + ` X${document.getElementById(`${room}AmountEntry`).value}`
    // legger strengen til listen
    missingItems[room].push(itemAddedToMissingList)
    console.log(missingItems[room])

}

// denne funksjonen skal gå gjennom alle elementene(arrays) i missingItems objektet
// også gå gjennom alle variablene i de elementene å legge di til et p tag i HTML dokumentet
function printHandleliste() {
    console.log(missingItems)
    let outputElement = document.getElementById("printHandlelisteResultat")
    outputElement.innerHTML = ``

    // gå gjennom alle elementer i missingItems objektet
    for (room in missingItems) {
        outputElement.innerHTML += `${room}: <br/>`

        // går gjennom alle variabler i elementet i missingItems objektet
        for (i in missingItems[room]) {
            outputElement.innerHTML += `${missingItems[room][i]} <br/>`
        }

        outputElement.innerHTML += `<br/>`
    }
}
