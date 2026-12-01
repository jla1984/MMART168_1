function makeMadLib() {
  let catName = document.getElementById("catName").value;
  let teamName = document.getElementById("teamName").value;
  let drink = document.getElementById("drink").value;
  let verb = document.getElementById("verb").value;
  let object = document.getElementById("object").value;
  let number = document.getElementById("number").value;

  story.style.display = "block";  

  document.getElementById("story").innerHTML =
    `During the 7th inning, <strong>${catName}</strong> from the 
    <strong>${teamName}</strong> drank a <strong>${drink}</strong>, then 
    <strong>${verb}</strong> a <strong>${object}</strong> into center field. 
    Officials delayed the game for <strong>${number}</strong> minutes.`;
}