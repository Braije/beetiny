/**
 * GRID LAYOUT BUILDER - Mai 2020 - Braije Christophe
 * Allow you to draw, move and resize any box container
 * base from an existing grid layer (12x16).
 */

  window.oncontextmenu = function (e) {
    e.preventDefault();
    return false;
  };

  /**
   * BUILD THE GRID LAYER (12x16)
   */

  var grid = document.querySelector('#grid');
  var grids = '';
  var row = 0;
  for (var i = 0; i < (12*16); i++) {
    var col = (i%12);
    if (col === 0) {
      row++;
    }
    var css = row + '-' + (col+1);
    grids += '<div class="grid" data-cell="'+css+'"> </div>';
  }
  grid.innerHTML = grids;

  // References.
  var cells = document.querySelectorAll("#grid .grid");
  var layout = document.querySelector("#layout");

  /**
   * BIND EVENTS ON EACH CELL.
   * - Goal is to have the position in the grid.
   * - Detect if it's draw or not.
   */

  var isDraw = false;
  var isDragArea = false;
  var start_position = false;
  var end_position = false;
  var current_position = false;
  var current_mouse = false;
  var current_container = false;
  var current_border = false;
  var previous_container = false;

  [].forEach.call(cells, function (cell) {

    cell.onmousedown = function () {
      isDraw = true;
      start_position = this.getAttribute("data-cell");
    };

    cell.onmouseup = function () {
      end_position = this.getAttribute("data-cell");
    };

    cell.onmouseover = function () {
      current_position = this.getAttribute("data-cell");
    };

    cell.onmouseout = function () {
      current_position = false;
    }

  });

  /**
   * GET CELLS AREA USE BY CONTAINER
   *
   * @param area
   * @returns {Array}
   */

  var getArea = function (area) {
    if (typeof area === 'string') {
      area = area.split("-").map(function (item) {
        return Number(item);
      });
    }
    var zone = [];
    for (var y = area[0]; y < area[2]; y++) {
      for (var x = area[1]; x < area[3]; x++) {
        zone.push(y + "-" + x);
      }
    }
    return zone;
  };

  /**
   * RESET AREA USE BY CONTAINER
   *
   * @param area
   */

  var resetArea = function (area) {

    var cellsUseArea = (typeof area === 'string') ? getArea(area) : area;

    [].forEach.call(cells, function (cell) {
      var pos = cell.getAttribute("data-cell");
      if (cellsUseArea.indexOf(pos) > -1) {
        //cell.removeAttribute('style');
        cell.isUse = false;
      }
    });

  };

  /**
   * AREA IS AVAILABLE ?
   *
   * @param cellsUseArea
   * @returns {boolean}
   */

  var areaFree = function (cellsUseArea) {
    var spaceAvailable = true;
    [].forEach.call(cells, function (cell) {
      var pos = cell.getAttribute("data-cell");
      if (cellsUseArea.indexOf(pos) > -1 && cell.isUse) {
        spaceAvailable = false;
      }
    });
    return spaceAvailable;
  };

  /**
   * FREEZE AREA BY CONTAINER
   *
   * @param cellsUseArea
   */

  var freezeArea = function (area) {

    var cellsUseArea = (typeof area === 'string') ? getArea(area) : area;

    [].forEach.call(cells, function (cell) {
      var pos = cell.getAttribute("data-cell");
      if (cellsUseArea.indexOf(pos) > -1) {
        //cell.style.background = "#a00";
        cell.isUse = true;
      }
    });
  };

  /**
   * CREATE CONTAINER
   *
   * @param zone {string} - optional
   */

  var createContainer = function (zone) {

    var from = false;
    var to = false;

    if (zone) {
      zone = zone.split("-");
      from = zone[0] + "-" + zone[1];
      to = zone[2] + "-" + zone[3];
    }

    var start = (from || start_position).split("-");
    var end = (to || end_position).split("-");

    var row_from = start[0];
    var row_to = end[0];

    var min_row = Math.min(row_from, row_to);
    var max_row = Math.max(row_from, row_to);

    var col_from = start[1];
    var col_to = end[1];

    var min_col = Math.min(col_from, col_to);
    var max_col = Math.max(col_from, col_to);

    var container = document.createElement("div");
    var area = [min_row,min_col,(max_row+1),(max_col+1)];

    var width = area[3] - area[1];
    var height = area[2] - area[0];

    /**
     * GET AREA USE BY THIS CONTAINER.
     */

    var cellsUseArea = getArea(area);

    /**
     * AREA IS AVAILABLE ?
     */

    if (areaFree(cellsUseArea) === false) {
      return;
    }

    /**
     * CREATE THE CONTAINER
     */

    container.innerHTML = "<span></span><span></span><span></span><span></span><div></div>";
    container.className = 'grid-container';
    container.setAttribute("style", "grid-area:" + area.join(' / '));
    container.setAttribute("data-area", area.join('-'));
    container.setAttribute("data-size", width + "-" + height);

    layout.appendChild(container);

    /**
     * INDICATE THAT CELLS ARE NOT LONGER AVAILABLE.
     */

    freezeArea(cellsUseArea);

    /**
     * DRAG HANDLER
     */

    var dragHandler = container.querySelector("div");

    dragHandler.onmousedown = function () {
      isDragArea = container;
    };

    dragHandler.onmouseup = function () {
      if (isDragArea) {
        isDragArea.classList.remove('drag');
      }
      isDragArea = false;
    };

    dragHandler.onclick = function () {
      trigger(document, "editArea", container);
    };

    /**
     * RESIZE HANDLER
     */

    var resizeHandler = container.querySelectorAll("span");

    // TOP.
    resizeHandler[0].onmousedown = function (e) {
      current_mouse = e.pageX + "-" + e.pageY;
      current_container = this.parentNode;
      current_container.classList.add('drag');
      current_border = 'top';
    };
    // RIGHT.
    resizeHandler[1].onmousedown = function (e) {
      current_mouse = e.pageX + "-" + e.pageY;
      current_container = this.parentNode;
      current_container.classList.add('drag');
      current_border = 'right';
    };
    // BOTTOM.
    resizeHandler[2].onmousedown = function (e) {
      current_mouse = e.pageX + "-" + e.pageY;
      current_container = this.parentNode;
      current_container.classList.add('drag');
      current_border = 'bottom';
    };
    // LEFT.
    resizeHandler[3].onmousedown = function (e) {
      current_mouse = e.pageX + "-" + e.pageY;
      current_container = this.parentNode;
      current_container.classList.add('drag');
      current_border = 'left';
    };

  };

  /**
   * DROP
   */

  document.onmouseup = function () {

    /**
     * RESIZE
     */

    if (current_mouse) {

      // Remove indicator.
      if (current_container) {
        current_container.classList.remove('drag');
      }

    }

    /**
     * DRAW
     */

    else if (isDraw) {

      /**
       * Clean cell highlight.
       */

      [].forEach.call(cells, function (cell) {
        cell.classList.remove("highlight");
      });

      /**
       * CREATE DIV CONTAINER?
       */

      if (end_position) {
        createContainer();
      }

    }

    /**
     * MOVE CONTAINER
     */

    else if (isDragArea) {

      /**
       * RESET CURRENT CONTAINER "DRAG"
       */

      isDragArea.classList.remove('drag');

      /**
       * TO REMOVE
       * - reset cells area
       * - remove container
       */

      if (isGarbage) {
        resetArea(isDragArea.getAttribute('data-area'));
        isDragArea.parentNode.removeChild(isDragArea);
      }

      /**
       * MOVE TO OTHER POSITION ?
       */

      else if (current_position) {

        resetArea(isDragArea.getAttribute('data-area'));

        // 1-1-3-8
        var from = isDragArea.getAttribute("data-area").split('-').map(function (item) {
          return Number(item)
        });

        // 5-5 -> 5-5-3-8
        var to = current_position.split('-').map(function (item) {
          return Number(item)
        });

        // Update area?
        var width = from[2] - from[0];
        var height = from[3] - from[1];

        var row_end = to[0] + width;
            row_end = (row_end > 17) ? 17 : row_end;
        var col_end = to[1] + height;
            col_end = (col_end > 13) ? 13 : col_end;

        var newPosition = [to[0],to[1],row_end,col_end];

        var cellsUseArea = getArea(newPosition.join('-'));
        var isFreeArea = areaFree(cellsUseArea);

        if (isFreeArea) {
          isDragArea.setAttribute("data-area", newPosition.join("-"));
          isDragArea.setAttribute("style", "grid-area: " + newPosition.join(" / "));
          freezeArea(cellsUseArea);
        }

      }

    }

    /**
     * RESET
     */

    isDraw = false;
    isDragArea = false;
    isGarbage = false;
    current_mouse = false;
    current_container = false;
    current_border = false;

  };

  /**
   * DRAG
   */

  document.onmousemove = function (e) {

    /**
     * RESIZE
     */

    if (current_mouse) {

      // Only from visible cell.
      if (current_position && current_container) {

        var coords_from = current_container.getAttribute("data-area").split("-").map(function (item) {
          return Number(item);
        });

        var row_start = coords_from[0];
        var row_end = coords_from[2];
        var col_start = coords_from[1];
        var col_end = coords_from[3];

        var coords_to = current_position.split("-");
        var to_row = Number(coords_to[0]);
        var to_col = Number(coords_to[1]);

        if (current_border === 'right') {
          col_end = to_col + 1;
          if (col_end <= col_start) {
            return;
          }
        }
        else if (current_border === 'left') {
          col_start = to_col;
          if (col_start >= col_end) {
            return;
          }
        }
        else if (current_border === 'top') {
          row_start = to_row;
          if (row_start >= row_end) {
            return;
          }
        }
        else if (current_border === 'bottom') {
          row_end = to_row + 1;
          if (row_end <= row_start) {
            return;
          }
        }

        // Reset cells area.
        var currentArea = getArea(coords_from);

        resetArea(currentArea);

        // Update container values.
        var newArea = [row_start,col_start,row_end,col_end];

        if (areaFree(getArea(newArea.join('-'))) === false) {
          return;
        }

        current_container.setAttribute("data-area", newArea.join('-'));
        current_container.setAttribute("style", "grid-area: " + newArea.join(' / '));

        // Freeze new cells area.
        freezeArea(newArea.join('-'));

      }

      current_mouse = e.pageX + "-" + e.pageY;

    }

    /**
     * DRAWING AREA
     * Highlight cells
     */

    else if (isDraw) {

      if (!current_position) {
        return;
      }

      var start = start_position.split("-");
      var current = current_position.split("-");

      var row_from = start[0];
      var row_to = current[0];

      var min_row = Math.min(row_from, row_to);
      var max_row = Math.max(row_from, row_to);

      var col_from = start[1];
      var col_to = current[1];

      var min_col = Math.min(col_from, col_to);
      var max_col = Math.max(col_from, col_to);

      [].forEach.call(cells, function (cell) {

        var coords = cell.getAttribute("data-cell").split("-");
        var row = coords[0];
        var col = coords[1];

        cell.classList.remove("highlight");

        if (row >= min_row && row <= max_row && col >= min_col && col <= max_col) {
          cell.classList.add("highlight");
        }

      });

    }

    /**
     * MOVE DRAG CONTAINER AREA
     */

    else if (isDragArea) {

      /**
       * MARK CONTAINER AS DRAG
       */

      isDragArea.classList.add('drag');

      /**
       * UPDATE SOURCE CONTAINER BASE FROM LOCATION ?
       */

      if (current_position) {

        resetArea(isDragArea.getAttribute('data-area'));

        // 1-1-3-8
        var from = isDragArea.getAttribute("data-area").split('-').map(function (item) {
          return Number(item)
        });

        // 5-5 -> 5-5-3-8
        var to = current_position.split('-').map(function (item) {
          return Number(item)
        });

        // Update area?
        var width = from[2] - from[0];
        var height = from[3] - from[1];

        var row_end = to[0] + width;
        //row_end = (row_end > 17) ? 17 : row_end;
        var col_end = to[1] + height;
        //col_end = (col_end > 13) ? 13 : col_end;

        var newPosition = [to[0], to[1], row_end, col_end];

        var cellsUseArea = getArea(newPosition.join('-'));
        var isFreeArea = areaFree(cellsUseArea);

        if (isFreeArea) {
          isDragArea.setAttribute("data-area", newPosition.join("-"));
          isDragArea.setAttribute("style", "grid-area: " + newPosition.join(" / "));
          freezeArea(cellsUseArea);
        }

      }

    }

  };

  /**
   * GARBAGE
   */

  var isGarbage = false;
  var garbage = document.querySelector("#garbage");

  garbage.onmouseover = function () {
    isGarbage = true;
  };

  garbage.onmouseout = function () {
    isGarbage = false;
  };

  /**
   * View order of container
   */

  var keyboard = document.querySelector("#grid-keyboard");

  keyboard.onmouseover  = function () {
    document.body.classList.add("show-grid-order");
  };
  keyboard.onmouseout  = function () {
    document.body.classList.remove("show-grid-order");
  };

  /**
   * CASE LOST FOCUS ON WINDOW
   * TODO: Loose focus remove drag etc..
   */

  document.body.onblur = function () {
    if (current_container) {
      current_container.classList.remove('drag');
    }
  };

  /**
   * DEMO
   */

  createContainer("1-1-2-13");
  createContainer("3-1-4-5");
  createContainer("3-6-4-7");
