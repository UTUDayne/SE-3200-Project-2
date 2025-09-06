let random_box = document.querySelector(".random_box");
let my_button = document.querySelector("#my_button");
let char_list = [{"name" : "Johnson", "bio" : "Marine", "occupation" : "Marine", "strength" : "15", "health" : "5", "style" : "color: darkgreen"}];

let fetched_chars = null;
let division = 0;

fetch("https://api.jsonbin.io/v3/b/68b9b5c8ae596e708fe2714e").then(function(response){
	response.json().then(function(data){
		console.log("The data is: ", data);
		fetched_chars = data.record;
	}); 
});


my_button.onclick = function(){
  //let chosen_char = char_list[Math.floor(Math.random() * char_list.length)];
  if(division){
    division.remove();
  }
  let characters = fetched_chars.characters;
  let chosen_char = characters[Math.floor(Math.random() * characters.length)];
  random_box.innerHTML = `
    <header>${chosen_char.name}</header>
    <ul>
      Stats:
      <li>Bio: ${chosen_char.bio}</li>
      <li>Occupation: ${chosen_char.occupation}</li>
      <li>Strength: ${chosen_char.strength}</li>
      <li>Health: ${chosen_char.health}</li>
    </ul>`;
  let random_header = document.querySelector(".random_box header")
	random_box.style = chosen_char.style, "border-radius: 0px;";
  random_header.style = `${chosen_char.background_color} width: 60%;`;
  division = document.createElement("div");
  division.id = "division";
  let new_content = document.createTextNode("Ready for Combat!");
  division.appendChild(new_content);
  document.body.appendChild(division);
};


/* JSON:

*/

// let makes = ["kia", "ford"]

// makes.forEach(list_makes);

// function list_makes(name){
//   console.log(name);
// };

// fetch("https://api.disneyapi.dev/character").then(function(response){
//   response.json().then(function(data){
//     console.log(data.data);
//     let name_list = [];
//     for(let i = 0; i < data.data.length; i++){
//       name_list.push(data.data[i].name);
//     }
//     // data.data.forEach(addName(name_list));
//     let art_div = document.createElement("div");
//     art_div.innerHTML = `<div>${name_list}</div>`;
//     document.body.appendChild(art_div);
//   });
// });

// addName = function(name, name_list){
//   name_list.push(name)
// }