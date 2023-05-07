var html = document.querySelector("html");
var iframe = document.querySelector("iframe");

/**
 * ACTIONS?
 */

var editor = {

  lang: "en",

  data: JSON.parse(document.querySelector("form textarea").value),

  init: function () {

  },

  get: function () {
    return top.editor.data;
  },

  set: function () {

  },

  frame: {

    close: function () {
      iframe.classList.remove("edition-frame-show");
      setTimeout(function () {
        html.classList.remove("edition-panel");
      }, 250);
    },

    open: function (what) {

    }

  }

};

// MAIN ACTION
(function () {

  // CLOSE FRAME FROM MAIN.
  on(document, "keydown", function (e) {
    if (e.keyCode === 27 || e.key === "Escape") {
      editor.frame.close();
    }
  });

  on(window, "message", function (message) {

    // CLOSE IFRAME FROM FRAME HIMSELF.
    if (message.data.action === "closeFrame") {
      editor.frame.close();
    }

    // FRAME ASK DATA.
    if (message.data.action === "getdata") {
      // SEND TO FRAME.
      iframe.contentWindow.postMessage(editor.data, "*");
    }

    // FRAME SAVE DATA.
    if (message.data.action === "savedata") {

    }

  });

})();

// DEBUG
(function () {

  var url = getUrlParams();

  if (url.frame) {
    html.className = "edition-panel";
    iframe.src = "./modules/" + url.frame;
    iframe.classList.add("edition-frame-show");
  }

})();

// MAIN LANDING PAGE.
(function () {

  var tableLayout = document.querySelector("#table-layout");

  var ready = function () {

    document.body.className += " ready";

    // Layout button.
    [].forEach.call( document.querySelectorAll("#layout-editor a"), function (link) {
      link.onclick = function () {
        html.className = "edition-panel";
        iframe.src = this.href;
        setTimeout(function () {
          iframe.classList.add("edition-frame-show");
        },125);
        return false;
      }
    });

  };
  var buildLayout = function (result) {

    var layout = result.layout["en"];
    var xhtml = "";

    // Build layout.
    layout.forEach(function (rows, rIndex ) {

      xhtml += "<div class='tr'>";

      var txt = "";

      if (rIndex === 0) {
        txt = "Header";
      }
      if (rIndex === (layout.length-1)) {
        txt = "Footer";
      }

      // For each rows.
      rows.columns.forEach(function (cols, cIndex) {

        var id = rIndex + "-" + cIndex;

        if ( cols.modules.length > 1 ) {

          var indicator = '';

          cols.modules.forEach(function () {
            indicator += "<span></span>";
          });

          xhtml += template("<label for='module_{id}' data-ref='{ref}' class='td-{size}'>{indicator}</label>", {
            ref: rIndex + "," + cIndex,
            size: cols.size,
            id: id,
            indicator: indicator
          });

        }
        else {

          xhtml += template("<label for='module_{id}' data-ref='{ref}' class='td-{size}'>{txt}</label>", {
            ref: rIndex + "," + cIndex,
            size: cols.size,
            txt: txt,
            id: id
          });

        }

      });

      xhtml += "</div>";

    });

    xhtml = "<div class='table-layout'>" + xhtml + "</div>";
    tableLayout.innerHTML = xhtml;

    // Build list module reference.
    var allLabels = [].slice.call(tableLayout.querySelectorAll("label[class^='td-']"));
    allLabels.forEach(function (label) {
      label.onclick = function () {
        allLabels.forEach(function (item) {
          item.classList.remove('active');
        });
        label.classList.add('active');
        html.className = "edition-panel";
      }
    });

    // QUEUE ANIMATE.
    var queueLayout = [].slice.call(tableLayout.querySelectorAll("[class^='td-']"));
    queueLayout.reverse();
    processLayout(queueLayout);

  };
  var processLayout = function (data) {

    var col = data[0];

    if (!col) {
      setTimeout(function () {
        ready();
      }, 125);
      return;
    }

    col.className += " ready";

    data = data.slice(1, data.length);

    setTimeout(function () {
      processLayout(data);
    }, 100);

  };

  buildLayout(editor.data);

})();
