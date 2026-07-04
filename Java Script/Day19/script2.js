var input = document.getElementById("name")
var center = document.querySelector(".center")
var second = document.querySelector(".second")

function generate(key, value) {
    let div = document.createElement("div")
    let keyDiv = document.createElement("div")
    keyDiv.innerHTML = key

    let valuediv = document.createElement("div")
    if (key === "flags") {
        let img = document.createElement("img")
        img.src = value
        valuediv.appendChild(img)
    } else if (key === "maps") {
        let a= document.createElement("a")
        a.href = value
        a.innerHTML = "Click to Open Google Map"
        a.target = "_blank"
        valuediv.appendChild(a)
    } else {
        valuediv.innerHTML = value
    }

    div.classList.add("items")

    div.appendChild(keyDiv)
    div.appendChild(valuediv)

    second.appendChild(div)
}

function getAPIData(){
    let name = "bharat"
    if(input.value !== "")
        name = input.value
    let request = new XMLHttpRequest()
    request.open("get", "https://restcountries.com/v3.1/name/"+name)
    request.send()

    request.addEventListener("load", ()=> {

        center.removeChild(second)
        second = document.createElement("div")
        second.classList.add("second")
        center.appendChild(second)

        let data = JSON.parse(request.responseText)
        data.forEach(x => {
            generate("name", x.name.official)
            generate("capital",x.capital)
            generate("flags",x.flags.png)
            generate("area",x.area)
            generate("region",x.region)
            generate("subregion",x.subregion)
            generate("population",x.population)
            generate("continents",x.continents)
            generate("landlocked",x.landlocked)
            generate("independent",x.independent)
            generate("borders",x.borders)
            generate("timezones",x.timezones)
            generate("maps",x.maps.googleMaps)
            generate("languages",Object.values(x.languages))
            generate("currencies",Object.values(Object.values(x, currencies)[0]))
        })
    })
}


// function getAPIData(){
//     let name = "bharat"
//     if(input.value !== "")
//         name = input.value
    
//     fetch("https://restcountries.com/v3.1/name/"+name)
//         .then((response) => {
//             response.json()
//                 .then((data) => {
//                     center.removeChild(second)
//                     second = document.createElement("div")
//                     second.classList.add("second")
//                     center.appendChild(second)

//                     let data = JSON.parse(request.responseText)
//                     data.forEach(x => {
//                     generate("name", x.name.official)
//                     generate("capital",x.capital)
//                     generate("flags",x.flags.png)
//                     generate("area",x.area)
//                     generate("region",x.region)
//                     generate("subregion",x.subregion)
//                     generate("population",x.population)
//                     generate("continents",x.continents)
//                     generate("landlocked",x.landlocked)
//                     generate("independent",x.independent)
//                     generate("borders",x.borders)
//                     generate("timezones",x.timezones)
//                     generate("maps",x.maps.googleMaps)
//                     generate("languages",Object.values(x.languages))
//                     generate("currencies",Object.values(Object.values(x, currencies)[0]))
//                 });
//             })
//             .catch(error => {
//                 alert("Invalid Country Name")
//             })
//         })
//         .catch((error) => {
//             alert("Invalid Country Name")
//     })
// }


// async function getAPIData() {
//     let name = "bharat"
//     if(input.value !== "")
//         name = input.value

//     try {
//         let response = await fetch("https://restcountries.com/v3.1/name/"+name)
//         let data = await response.json()

//                     center.removeChild(second)
//                     second = document.createElement("div")
//                     second.classList.add("second")
//                     center.appendChild(second)

//                     data.forEach(x => {
//                     generate("name", x.name.official)
//                     generate("capital",x.capital)
//                     generate("flags",x.flags.png)
//                     generate("area",x.area)
//                     generate("region",x.region)
//                     generate("subregion",x.subregion)
//                     generate("population",x.population)
//                     generate("continents",x.continents)
//                     generate("landlocked",x.landlocked)
//                     generate("independent",x.independent)
//                     generate("borders",x.borders)
//                     generate("timezones",x.timezones)
//                     generate("maps",x.maps.googleMaps)
//                     generate("languages",Object.values(x.languages))
//                     generate("currencies",Object.values(Object.values(x, currencies)[0]))
//                 });
//             } catch (error) {
//                 alert("Invalid Country Name")
//     }
// }

getAPIData()