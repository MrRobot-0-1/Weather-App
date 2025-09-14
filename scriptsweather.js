const degreeNode = document.querySelector(".degree");
const cityNode = document.querySelector(".city");
const conditionNode = document.querySelector(".condition");
const containerNode = document.querySelector(".container");

function getUrl(q) {
    return `https://api.weatherapi.com/v1/current.json?q=${q}&lang=ru&key=971ca34d1bf749bd954162900250809`
}

async function getData() {
    const response = await fetch(getUrl(cityNode.value));
    const data = await response.json();
    degreeNode.innerText = data.current.temp_c
    conditionNode.innerText = data.current.condition.text

    switch (data.current.condition.text) {
        case "Ясно":
            containerNode.classList.remove("rainy");
            containerNode.classList.add("sunny");
            break;
    
        case "Переменная облачность":
            containerNode.classList.remove("sunny");
            containerNode.classList.add("rainy");
            break;
    }
}

getData()
cityNode.addEventListener("change", getData);
