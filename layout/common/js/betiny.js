/**
 * MICRO API - Braije Christophe 2017
 */
var betiny = (function (document, window, $) {

  /**
   * Node covers all elements, but also the document objects
   */

  var node = Node.prototype,
    nodeList = NodeList.prototype,
    forEach = 'forEach',
    trigger = 'trigger',
    each = [][forEach],
    dummy = document.createElement('i');

  /**
   * SELECTOR
   *
   *  $('p:first-child a');
   *
   * @param s {string} - selector
   * @returns {any}
   */

  $ = function (s) {
    var r = document.querySelectorAll(s || '☺');
    return r.length === 1 ? r[0] : r;
  };

  /**
   * LOOPING
   *
   *  $('p').forEach(function (el, index) { ... });
   */

  nodeList[forEach] = each;

  /**
   * EVENTS
   * we have to explicitly add a window.on as it's not included
   * in the Node object.
   *
   *  $('p:first-child a').on('click', function (event) { ... });
   *
   * @type {function(*=, *=): Node}
   */

  window.on = node.on = function (event, fn) {
    this.addEventListener(event, fn, false);
    return this;
  };

  nodeList.on = function (event, fn) {
    this[forEach](function (el) {
      el.on(event, fn);
    });
    return this;
  };

  /**
   * TRIGGER
   * we save a few bytes (but none really in compression)
   * by using [trigger] - really it's for consistency in the
   * source code.
   *
   *  $("#toto a").trigger("click");
   *
   * @type {function(*=, *=): *}
   */

  window[trigger] = node[trigger] = function (type, data) {
    // construct an HTML event. This could have
    // been a real custom event
    var event = document.createEvent('HTMLEvents');
    event.initEvent(type, true, true);
    event.data = data || {};
    event.eventName = type;
    event.target = this;
    this.dispatchEvent(event);
    return this;
  };

  nodeList[trigger] = function (event) {
    this[forEach](function (el) {
      el[trigger](event);
    });
    return this;
  };

  /**
   * DELEGATE
   *
   *  $('body').delegate('li > a', 'click', fn);
   *
   * @param selector
   * @param event
   * @param fn
   * @returns {Node}
   */

  node.delegate = function (selector, event, fn) {
    var matches = this.mozMatchesSelector || this.webkitMatchesSelector || this.oMatchesSelector || this.matchesSelector || (function (selector) {
      var target = this,
        elements = $(selector),
        match = false;
      if (elements instanceof NodeList) {
        elements.forEach(function (el) {
          if (el === target) {
            match = true;
          }
        });
      }
      else if (elements === target) {
        match = true;
      }
      return match;
    });
    this.on(event, function (event) {
      if (matches.call(event.target, selector)) {
        fn.call(event.target, event);
      }
    });
    return this;
  };

  /**
   * $.on and $.trigger allow for pub/sub type global
   * custom events.
   */

  $.on = node.on.bind(dummy);
  $[trigger] = node[trigger].bind(dummy);

  return $;

})(document, this);

/**
 * AJAX
 *
 * @param config {object}
 * @returns {Promise}
 */

betiny.ajax = function (config) {
  var xhr = new XMLHttpRequest();
  xhr.open(config.type, config.url || 'GET', true);
  xhr.send();
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        var resp = xhr.responseText;
        if (config.success) {
          config.success(resp);
        }
      }
      else if (config.error) {
        config.error(xhr.status);
      }
    }
  };
};
