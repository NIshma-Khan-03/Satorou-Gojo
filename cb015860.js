


document.querySelector(".button1").onclick = function() {

    document.documentElement.style.setProperty('--bg-color', '#fbf6f8');
    document.documentElement.style.setProperty('--text-color', '#0f0e1e');
    document.documentElement.style.setProperty('--box-bg', '#faeee9');
    document.documentElement.style.setProperty('--border-color', '#E9ECFF');

    document.getElementById("main-img").src = "light/light1.jpg";
    document.getElementById("img2").src = "light/light2.jpg";
    document.getElementById("img3").src = "light/light3.jpg";
    document.getElementById("img4").src = "light/light4.jpg";
    document.getElementById("img5").src = "light/light5.jpg";
}



document.querySelector(".button2").onclick = function() {

    document.documentElement.style.setProperty('--bg-color', '#0b0c10');
    document.documentElement.style.setProperty('--text-color', '#f5f5f5');
    document.documentElement.style.setProperty('--box-bg', '#4f4d4dff');
    document.documentElement.style.setProperty('--border-color', '#4f4d4dff');


    document.getElementById("main-img").src = "dark/dark4.jpg";
    document.getElementById("img2").src = "dark/dark2.jpg";
    document.getElementById("img3").src = "dark/dark3.jpg";
    document.getElementById("img4").src = "dark/dark1.jpg";
    document.getElementById("img5").src = "dark/dark5.jpg";
}



function changeText() {
  const heading = document.querySelector(".head");
  heading.textContent = "Satoru Gojo: God of Infinity";
}