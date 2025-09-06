import { getCelebrities } from "./database.js"

const celebrities = getCelebrities()

export const Celebrities = () => {
    let html = "<ol>"

    for (const celebrity of celebrities) {
        html += `<li 
                    data-id="${celebrity.id}" 
                    data-name="${celebrity.name}"
                    data-type="celebrity"
                    data-sport="${celebrity.sport}"
                    id="star--${celebrity.id}">
                    ${celebrity.name}
                </li>`
    }

    html += "</ol>"
    return html
}

document.addEventListener(
    "click",
(clickEvent) => {
    const itemClicked = clickEvent.target
    const celebrityName = itemClicked.dataset.name
    const celebritySport = itemClicked.dataset.sport
        
         if (itemClicked.dataset.type === "celebrity") {

       window.alert(`${celebrityName}'s sport is ${celebritySport}`)
    
}
})