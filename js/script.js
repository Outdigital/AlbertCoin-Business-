"use strict";

document.addEventListener("DOMContentLoaded", () => {
  console.log("AlbertCoin Technology website is ready.");

  const links = document.querySelectorAll('nav a');

  links.forEach((link) => {
    link.addEventListener("click", () => {
      console.log("Navigation:", link.textContent);
    });
  });
});
