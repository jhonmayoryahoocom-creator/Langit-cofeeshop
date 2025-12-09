let gambar = [
  "01.png",
  "02.jpg",
  "03.png"
  
  
];

let index = 0;

setInterval(() => {
  index = (index + 1) % gambar.length;
  document.getElementById("slide-img").src = gambar[index];
}, 3000);
