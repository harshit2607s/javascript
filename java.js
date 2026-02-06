// function handleclick(){
//     const button = document.
//     getElementById("btn");
//     button.textContent="clicked"
// }


//   const btn = document.getElementById("myBtn");

//   btn.addEventListener("click", function () {
//     btn.style.backgroundColor = "red";   // change color here
//     btn.style.color = "white";            // text color
//   });

//   const btn = document.getElementById("myBtn");

//   btn.addEventListener("click", function () {
//     if (btn.style.backgroundColor === "blue") {
//       btn.style.backgroundColor = "green";
//     } else {
//       btn.style.backgroundColor = "blue";
//     }
//     btn.style.color = "white";
//   });

//   const btn = document.getElementById("myBtn");

//   btn.addEventListener("click", () => {
//     btn.classList.toggle("active");
//   });

const btn = document.getElementById("btn");

    btn.addEventListener("click", () => {
      const randomColor = `rgb(
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)}
      )`;

      btn.style.backgroundColor = randomColor;
    });