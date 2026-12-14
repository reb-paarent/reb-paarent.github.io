/* 
Toggle the dropdown menu when the user clicks the button. 

Code taken from https://www.w3schools.com/howto/howto_js_dropdown.asp
*/
function menu() {
  const menu = document.getElementById("menu-items");
  if (menu) {
    menu.classList.toggle("show");
  }
}

/* Close dropdown menus when the user clicks away. */
window.onclick = function (event) {
  const target = event.target;

  if (!(target instanceof Element) || !target.closest(".menu-button")) {
    const menus = document.getElementsByClassName("menu-items");

    for (let i = 0; i < menus.length; i++) {
      menus[i].classList.remove("show");
    }
  }
};
