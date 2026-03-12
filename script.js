function predictFuture(){

let name = document.getElementById("name").value;
let color = document.getElementById("color").value;
let hobby = document.getElementById("hobby").value;

let year = 2025 + Math.floor(Math.random()*20);

let predictions = [

`${name}, in ${year} you will start a company selling ${color} robots that do ${hobby}.`,

`In ${year}, ${name} will become a viral meme because of an unusual ${hobby} talent.`,

`Scientists in ${year} will discover that ${name}'s ${hobby} skills are beyond human limits.`,

`${name}, in ${year} you might invent a ${color} gadget that accidentally becomes famous.`,

`Breaking News ${year}: ${name} becomes world champion of competitive ${hobby}.`,

`In ${year}, aliens visit Earth just to learn ${hobby} from ${name}.`,

`${name}, in ${year} you will become the official ambassador of ${color} colored things.`,

`In ${year}, a movie will be made about ${name}'s legendary ${hobby} journey.`,

`${name}, your ${hobby} hobby will turn into a million-dollar idea in ${year}.`,

`In ${year}, people will celebrate "${name} Day" because of your amazing ${hobby} skills.`

];

let random = Math.floor(Math.random() * predictions.length);

document.getElementById("result").innerText = "🔮 " + predictions[random];
}