/**
 * ARIA-CONTROLER 1.2 - Braije Christophe Mai 2018
 *  - introduce animation concept (october 2018)
 */

(function (win, doc, previous) {

  /**
   * Get nearest parent that fit the selector.
   * @param elm - dom element
   * @param slc - selector
   */

  var prev = function (elm, slc) {
    var temp = {};
    for (; elm && elm !== document; elm = elm.parentNode) {
      var childs = elm.querySelectorAll(slc);
      if (childs.length >= 2) {
        temp.children = childs;
        temp.parent = elm;
        break;
      }
    }

    return temp;
  };

  /**
   * Trap tabbing keyboard navigation inside an element.
   * @param elm - dom element
   * @returns {*}
   */

  var trap = function (elm) {

    var fields = elm.querySelectorAll("a[href], input, select, textarea, button");

    // Maybe the container himself can be focusable!
    if (elm.getAttribute("tabindex")) {
      fields = Array.prototype.slice.call(fields);
      fields.unshift(elm);
    }

    var first = fields[0];
    var last = fields[fields.length - 1];

    first.focus();

    elm.onkeydown = function (e) {
      if ((e.key === 'Tab' || e.keyCode === 9)) {
        if (e.shiftKey) {
          if (doc.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        }
        else {
          if (doc.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    return elm;
  };

  /**
   * Use from dropdown.
   * @param e
   */

  var reset = function (e) {

    var current = e.target || false;

    if (previous && current && previous !== current) {

      // Reset brother if need.
      [].forEach.call(previous.from, function (brother) {
        if (brother.get("aria-expanded") === "true") {
          brother.set("aria-expanded", false);
        }
      });

      // Reset target if need.
      [].forEach.call(previous.to, function (targ) {
        if (!targ.has("hidden")) {
          targ.set("hidden", "");
        }
      });

      // Trigger.
      $wt.trigger(window, "aria-dropdown-previous-close", previous);

      previous = false;

    }

  };

  /**
   * Dropdown is show.
   * @param elm
   */

  var menu = function (elm) {
    if (!this.has("hidden")) {
      previous = elm;
    }
  };

  /**
   * Modal is show.
   * @param elm
   * @param escKey
   */

  var dialog = function (elm, escKey) {
    if (!escKey && !this.has("hidden")) {
      win.lastFocus = elm;
      win.lastDialog = this;
      doc.body.setAttribute("aria-hidden", true);
      trap(this, true);
    }
    else {
      doc.body.removeAttribute("aria-hidden");
      if (win.lastFocus) {
        win.lastFocus.focus();
        win.lastFocus = false;
      }

      if (win.lastDialog) {
        win.lastDialog.set("hidden", "");
        win.lastDialog = false;
      }

    }
  };

  /**
   * Tab is show.
   * @param elm
   * @param init
   * @param focus
   */

  var tab = function (elm, init, focus) {

    // Find the previous parent to collect all tabs.
    var tabs = prev(elm, '[role="tab"]');

    // Then for each of them.
    [].forEach.call(tabs.children, function (btn, index) {

      // Init.
      if (init) {

        // Init tabindex.
        btn.setAttribute("tabindex", (btn.getAttribute("aria-selected") === "true") ? 0 : -1);

        // Keyboard navigation.
        btn.index = index;

        // Events.
        btn.onkeydown = function (e) {

          // Catch events.
          var e = e || win.event,
              current = false;

          // Right.
          if (e.keyCode === 39) {
            current = tabs.children[btn.index + 1] || tabs.children[0];
          }

          // Left.
          else if (e.keyCode === 37) {
            current = tabs.children[btn.index - 1] || tabs.children[tabs.children.length - 1];
          }

          // Home.
          else if (e.keyCode === 36) {
            current = tabs.children[0];
          }

          // End.
          else if (e.keyCode === 35) {
            current = tabs.children[tabs.children.length - 1];
          }

          // Switch to another tab.
          if (/35|36|37|39/.test(e.keyCode) && current) {

            // Do nothing if himself.
            if (current !== this) {

              // I don't remember why comment?
              // Tab( current, false, true );

              // Perform the click events.
              current.click();

              // And focus on it.
              current.focus();

            }

            // Prevent default.
            e.preventDefault();

          }

        };
      }

      // Click -> reset
      else {

        // Reset tab.
        btn.set("aria-selected", "false");
        btn.set("tabindex", -1);

        // Reset tab target.
        var cntrl = btn.get("aria-controls");
        [].forEach.call(doc.querySelectorAll("." + cntrl + ", #" + cntrl), function (item) {
          item.setAttribute("hidden", "");
        });

      }

    });

    // Otherwise.
    if (!init) {

      // Enable tab.
      elm.set("aria-selected", "true");
      elm.set("tabindex", 0);

      // And focus on it if need.
      if (focus) {
        elm.focus();
      }

    }

  };

  /**
   * "Accordion".
   * @param elm
   */

  var heading = function (elm) {

    var heads = prev(elm, '[role="heading"] [aria-controls]');

    [].forEach.call(heads.children, function (head, index) {

      if (!head.index) {

        head.index = index;

        head.onkeydown = function (e) {

          var e = e || win.event,
              current = false;

          // Up.
          if (e.keyCode === 40) {
            current = heads.children[head.index + 1] || heads.children[0];
          }

          // Down.
          else if (e.keyCode === 38) {
            current = heads.children[head.index - 1] || heads.children[heads.children.length - 1];
          }

          // Home.
          else if (e.keyCode === 36) {
            current = heads.children[0];
          }

          // End.
          else if (e.keyCode === 35) {
            current = heads.children[heads.children.length - 1];
          }

          if (/35|36|38|40/.test(e.keyCode) && current) {

            if (current !== this) {
              current.focus();
            }

            e.preventDefault();

          }

        };

      }

    });

  };

  /**
   * Utils.
   * - Bind some shortcut properties.
   * @param elm
   * @returns {*}
   */

  var bind = function (elm) {
    elm.has = elm.hasAttribute;
    elm.get = elm.getAttribute;
    elm.set = elm.setAttribute;
    elm.del = elm.removeAttribute;
    elm.menu = menu;
    elm.dialog = dialog;
    elm.tab = tab;
    elm.heading = heading;

    return elm;
  };

  /**
   * Init.
   */

  var aria = function (container) {

    // We don't control if it's a link or button or anything else.
    [].forEach.call(container.querySelectorAll('[aria-controls]'), function (elm) {

      // Job already done.
      if (!elm.get) {

        // Bind shortcut events.
        bind(elm);

        // Init any role as function if available.
        // -> TAB
        // -> HEADING (accordion)
        var role = elm.get("role") || bind(elm.parentNode).get("role");

        if (role && elm[role]) {
          elm[role](elm, true);
        }

        // Click on controler.
        var controls = function (e) {

          // Avoid native events from link.
          e.preventDefault();

          // Animation in progress.
          if (elm.isAnimate || !e.target.get) {
            return;
          }

          // Shortcut.
          var cntrl = e.target.get("aria-controls");
          var isSelected = e.target.get("aria-selected");
          var role = e.target.get("role");

          if (cntrl === '') {
            console.log("WTINFO: Empty controlers ", e.target);

            return;
          }

          // Trigger events.
          //$wt.trigger(elm, cntrl);

          // Trigger global events.
          //$wt.trigger(window, "aria-controls", this);

          // As checkbox button
          if (isSelected && role === "checkbox") {
            e.target.set("aria-selected", (isSelected === "false"));
          }

          // Do nothing if this element is selected
          // Case if TAB or ACCORDION
          else if (isSelected && isSelected === "true") {
            return;
          }

          // Reset any previous open dropdown.
          reset(e);

          // Synchronise controler that use the same controlers "id".
          var brothers = doc.querySelectorAll('[aria-controls="' + cntrl + '"]');

          elm.FROM = brothers;

          // For each of them.
          [].forEach.call(brothers, function (brother) {

            // Skip.
            if (!brother.get) {
              return;
            }

            // Shortcuts.
            var expanded = brother.get("aria-expanded");
            var role = brother.get("role");

            // Toggle expanded attribute on same controler.
            if (expanded) {
              brother.set("aria-expanded", (expanded === "false"));
            }

            // Run dedicate function on each click.
            if (role && brother[role]) {
              brother[role](elm);
            }

          });

          // Synchronise children + trigger events.
          var children = doc.querySelectorAll("." + cntrl + ", #" + cntrl);

          elm.TO = children;

          // For each of them.
          [].forEach.call(children, function (child) {

            // Bind shortcut events.
            bind(child);

            // Shortcuts.
            var hide = child.has("hidden");
            var role = child.get("role");

            // Disable enable CSS :-)
            if (child.tagName === "LINK" && cntrl === child.id) {
              (child.has("disabled")) ? child.del("disabled") : child.set("disabled", "");
            }

            else {

              // It's an animated components?
              var animated = (function () {

                if ((child.className || "").indexOf("animated [") !== -1) {

                  elm.animated = child.className.replace(/(.*)animated\ \[(.*)\](.*)/ig, "$2").split(",");

                  [].forEach.call(elm.animated, function (e) {
                    child.className = child.className.replace(" " + e, "");
                  });

                  return elm.animated;

                }

                return false;

              })();

              // Case animated component.
              if (animated) {

                // Bind extra events.
                if (!child.animationsEvents) {

                  // Animated start.
                  child.addEventListener("animationstart", function () {

                    // Set elm as animate.
                    elm.isAnimate = true;

                  });

                  // Animated end.
                  child.addEventListener("animationend", function () {

                    // Close.
                    if (child.className.indexOf(" " + animated[1]) !== -1) {

                      // Wait a little bit to avoid cutting animation.
                      setTimeout(function () {

                        // Then hide children.
                        child.set("hidden", "");

                        // Heuuu (forget).
                        elm.del("hidden");

                        // Case if dialog.
                        if (child.get("role") === "dialog") {
                          dialog(false, true);
                        }

                      }, 10);

                    }

                    // Animation end.
                    elm.isAnimate = false;

                  });

                  // Do not bind twice.
                  child.animationsEvents = true;

                }

                // Direction: hide or not?
                elm.direction = (hide) ? 0 : 1;

                // Apply the correct class animate.
                child.className += " " + animated[elm.direction];

                // Out to In, remove the hidden attribute.
                if (elm.direction === 0) {
                  child.del("hidden");
                }

              }

              // Otherwise, show if hide.
              else if (hide) {
                child.del("hidden");
              }

              // If not animate, hide if show.
              else if (!animated) {
                child.set("hidden", "");
              }

              // Extra process base from role: MENU - DIALOG - REGION.
              if (role && child[role]) {
                elm.from = brothers;
                elm.to = children;
                child[role](elm);
              }

              // Focus if need.
              if (child.has("aria-controls")) {
                child.focus();
              }

            }

          });

          // Trigger events Javascript base from controler name.
          if (typeof window[cntrl] === "function") {
            window[cntrl](elm);
          }

        };

        // Bind event click on controler.
        elm.on("click", controls);

      }

    });

  };

  /**
   * CASE AS UTILITY (UEC).
   * TODO: as service (with css)
   */

  aria.run = function (obj) {

    // By default, use "document".
    var wrapper = (obj.params.include) ? document.querySelector(obj.params.include) : document;

    wrapper.params = obj.params;

    /*if (wrapper.params.custom) {
      $wt.load(wrapper.params.custom, function () {
        aria.init(wrapper);
      });
    }
    else {*/
      aria.init(wrapper);
    //}

  };

  /**
   * Catch events inside wt.
   */

  aria.on = function (controler, callback) {
    window[controler] = callback;
  };

  window.addEventListener('load', () => {

    /**
     * Reset any previous dropdown open.
     */

    document.body.addEventListener("click", reset);

    /**
     * Catch ESC to close any dialog.
     */

    document.body.addEventListener( "keydown" , function (e) {
      if (e.keyCode === 27) {
        dialog(false, true);
      }
    });

  })

  /**
   * Aria init.
   * This method should be use internally
   * for any futur aria component.
   *
   * @container = wrapper dom object that contains aria-controls attribute.
   */

  aria.init = function (container) {
    aria(container);
  };

  /**
   * Expose
   */

  aria.trap = trap;

  /**
   * Expose.
   * @type {aria}
   */

  window.aria = aria;

})(window, document, false);
