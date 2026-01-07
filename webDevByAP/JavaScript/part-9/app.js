
let url = "https://catfact.ninja/fact"

async function getFatch() {
    let res = await fetch(url);
    console.log(res);
    
}