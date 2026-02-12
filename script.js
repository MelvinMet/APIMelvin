const nupp1 = document.querySelector("#btn1")
const pildike = document.querySelector("#img1")
let image1 = ""
async function getPic() {
    const response = await fetch('https://randomfox.ca/floof/');
    const data = await response.json();
    image1 = data.image
    console.log(image1);
}



nupp1.addEventListener("click", async function () {
    await getPic()
    pildike.src = image1
    
})