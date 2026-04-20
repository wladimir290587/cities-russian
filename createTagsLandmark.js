export function createTags(tag, values) {
    let tagName = document.createElement(tag);
    tagName.innerHTML = values;
    return tagName;
}
export function createDivLandmark(src, text) {
    let div = document.createElement('div');
    let img = document.createElement('img');
    img.src = src;

    let divText = document.createElement('div');
    divText.classList.add('landmarkText');
    let p = document.createElement('p');
    p.innerHTML = text;
    divText.appendChild(p);

    div.appendChild(img);
    div.appendChild(divText);
    div.classList.add('landmark');
    return div;
}