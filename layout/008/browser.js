/**
 * BROWSER MODULES - Mai 2020 - Braije Christophe
 */



/**
 * Close browser panel on ESC.
 */

document.onkeydown = function (e) {
  if (e.keyCode === 27 || e.key === "Escape") {
    document.body.classList.remove('show-browser-module');
    document.body.classList.remove('show-modules');
    if (previous_container) {
      previous_container.classList.remove('edit');
    }
  }
};

/**
 * REFERENCES
 */

var current_editArea = false;
var previous_container = false;
var areaName = document.querySelector("#areaName");
var areaClass = document.querySelector("#areaClass");
var areaModule = document.querySelector("#module-area");
/**
 * CATCH ON EDIT AREA
 */

document.addEventListener("editArea", function (e) {

  current_editArea = e.parameters;

  areaName.value = current_editArea.getAttribute('data-name') || '';
  areaClass.value = current_editArea.getAttribute('data-class') || '';

  if (previous_container) {
    previous_container.classList.remove('edit');
  }

  current_editArea.classList.add('edit');

  document.body.classList.add('show-browser-module');

  previous_container = current_editArea;

});

/**
 * FIELDS
 */

areaName.onkeyup = function () {
  if (current_editArea) {
    current_editArea.setAttribute("data-name", this.value);
  }
};

areaClass.onkeyup = function () {
  if (current_editArea) {
    current_editArea.setAttribute("data-class", this.value);
  }
};
areaModule.onclick = function () {
  document.body.classList.toggle('show-modules')
};
