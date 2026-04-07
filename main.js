const input = document.getElementById("usernameinput")
const btngem = document.getElementById("btngem")
const btnhent = document.getElementById("btnhent")
const output = document.getElementById("output")
const btnslet = document.getElementById("btnslet")
const btngemsess = document.getElementById("btngemsess")
const btngemli = document.getElementById("btngemli")

btngem.addEventListener("click", () =>{
    localStorage.setItem("username", input.value);
    output.textContent = "navn gemt: " + input.value
})

btnhent.addEventListener("click", () => {
    output.textContent = localStorage.getItem("username");
})

btnslet.addEventListener("click", () => {
    localStorage.removeItem("username");
    output.textContent = ""
})

btngemsess.addEventListener("click", () => {
    sessionStorage.setItem("tempname", input.value);
    output.textContent = input.value + " gemt i sessionStorage"
})

btngemli.addEventListener("click", () => {
    const newName = document.getElementById("usernameinput").value
    const data = JSON.parse( localStorage.getItem("names")) || [];
    data.push(newName);
    localStorage.setItem( "names", JSON.stringify(data) );
    output.textContent = data
})