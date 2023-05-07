/**
 * DRAFT.
 */

var properties = {

  // Populate fields?
  init: function () {

  },

  cancel: function () {

  },

  save: function () {

  }

};


/* LOAD */
if (editor) {

  var data = editor.get();

  var properties = merge({}, data.properties[editor.lang]);

  for (var name in properties) {
    var field = document.querySelector("[name='" + name + "']");
    if (field) {
      field.value = properties[name];
    }
  }

}

/* SAVE - CANCEL */
(function () {

  var button = document.querySelectorAll(".fields-toolbar button");
  var save = button[0];
  var cancel = button[1];

  cancel.onclick = function () {
    editor.frame.close();
  };

  save.onclick = function () {

    // Collect info
    for(var name in properties) {
      var field = document.querySelector("[name='" + name + "']");
      if (field) {
        top.editor.data.properties["en"][name] = field.value;
      }
    }

    editor.frame.close();

  };

  document.addEventListener("keydown", function (e) {
    if (e.keyCode === 27 || e.key === "Escape") {
      editor.frame.close();
    }
  });

})();

/* SCROLL */
(function () {

  var description = document.querySelectorAll(".fields-content .desc");
  var field_container = document.querySelector(".fields");
  var fields = field_container.querySelectorAll(".field");

  var check = function (e) {
    fields.forEach(function (field, index) {
      var pos = field.getBoundingClientRect().top;
      if (pos < 0 || pos > (field_container.offsetHeight/2)) {
        field.classList.remove("active");
      }
      else {
        field.classList.add("active");
        description.forEach(function (desc, nbr) {
          if (nbr === index) {
            desc.classList.add("active");
          }
          else {
            desc.classList.remove("active");
          }
        })
      }
    });
  };

  field_container.addEventListener("scroll", check, {passive: true});

})();

/* UPLOAD */
(function () {

  var imageSrc = document.querySelector('#image-src');
  var demoImage = document.querySelector('.image-preview img');
  var preview = document.querySelector('#image-preview img');
  var cells = document.querySelectorAll('table tbody td');
  var fieldFile = document.querySelector('#file');

  // x = (n * (3/4)) - y
  var calculateImageSize = function (data) {
    var padding;
    if(data.endsWith("==")) {
      padding = 2;
    }
    else if (data.endsWith("=")) {
      padding = 1;
    }
    else {
      padding = 0;
    }
    //return ((data.length * (3/4)) - padding) / 1000;
    return Math.floor(((data.length / 4 ) * 3 - padding) / 1000);
  };

  var updateImage = function (data, options) {

    demoImage.src = data;
    preview.src = data;
    imageSrc.value = data;

    cells[0].innerHTML = data.split('/')[1].split(';')[0];
    cells[2].innerHTML = calculateImageSize(data) + " Ko";

    var img = new Image();

    img.onload = function () {

      var width = img.width;
      var height = img.height;

      cells[1].innerHTML = width + " x " + height;

      /*
      var canvas = document.createElement('canvas');
      var ctx = canvas.getContext('2d');
      var MAX_WIDTH = width || 320;
      var MAX_HEIGHT = height || 220;

      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      }
      else if (height > MAX_HEIGHT) {
        width *= MAX_HEIGHT / height;
        height = MAX_HEIGHT;
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      //cb(canvas.toDataURL("image/jpeg", 0.75))
      */

    };

    img.src = data;


  };

  if (imageSrc.value !== "") {
    updateImage(imageSrc.value);
  }

  on(fieldFile, "change", function (e) {

    if (window.File && window.FileReader && window.FileList && window.Blob) {

        var file = fieldFile.files[0];

        if (!file) {
          return;
        }

        var reader = new FileReader();

        reader.onload = function () {
          updateImage(reader.result);
        };

        reader.readAsDataURL(file);

    }
    else {
      alert("Your browser is too old to support HTML5 File's API.");
    }

  });

})();
