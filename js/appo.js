
/* MALAWI CONNECT - MAIN APPLICATION */

document.addEventListener("DOMContentLoaded", () => {
  console.log("Malawi Connect is ready!");

  const menuButton = document.getElementById("menuButton");
  const navigation = document.getElementById("mainNavigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      navigation.classList.toggle("active");
    });
  }
});
