const abcData = [
  { letter: "A", word: "Book", image:"book2.jpg" },
  { letter: "B", word: "Apple",  image: "apple.jpg" },
  // Add all 26 letters...
];

const grid = document.getElementById("abc-grid");
grid.style.color="black"
abcData.forEach(item => {
  grid.innerHTML += `
    <div class="card">
      <h2 id="">${item.letter} </h2>
      <img class="image1" src="${item.image}" alt="${item.word}">
      <p>${item.word}</p>
    </div>`;
});

const color_c=[ "blue", "red", "green"]

function getcolor1(){
    var index=Math.floor(Math.random() * color_c.length);
    return color_c[index]
}

 var head=document.getElementById("pop")

 function change_color(){
    head.style.color=getcolor1()
 } 
 
 