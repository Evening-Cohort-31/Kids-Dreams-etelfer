import { getChildren } from "./database.js"

const children = getChildren()

export const Kids = () => {
    let html = "<ol>"

    for (const child of children) {
        html += `<li data-id="${child.id}" data-name="${child.name}" data-type="child" data-wish="${child.wish}">${child.name}</li>`
    }

    html += "</ol>"
    return html
}

document.addEventListener(
    "click",
(clickEvent) => {
    const itemClicked = clickEvent.target
    const childName = itemClicked.dataset.name
    const childWish = itemClicked.dataset.wish
        
         if (itemClicked.dataset.type === "child") {

       window.alert(`${childName}'s wish is to ${childWish}`)
    
}
})