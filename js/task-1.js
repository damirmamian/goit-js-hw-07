const categories = document.querySelectorAll(".item")
console.log(`Number of categories: ${categories.length}`);

categories.forEach(item => {
    const itemName = item.querySelector("h2");
    console.log(`Category: ${itemName.textContent}`);
    const list = item.querySelectorAll("li")
    console.log(`Elements: ${list.length}`);

});