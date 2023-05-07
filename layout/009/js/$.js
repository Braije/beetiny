
$ = (function (document, window, $) {

  // -------------------------------------------
  // Node covers all elements, but also the document objects
  // -------------------------------------------

  var node = Node.prototype,
      nodeList = NodeList.prototype,
      forEach = 'forEach',
      trigger = 'trigger',
      each = [][forEach],
      dummy = document.createElement('i');

  // -------------------------------------------
  // SELECTOR
  // -------------------------------------------
  // var links = $('p:first-child a');
  // -------------------------------------------

  $ = function (s) {
    // querySelectorAll requires a string with a length
    // otherwise it throws an exception
    var r = document.querySelectorAll(s || '☺'),
        length = r.length;
    // if we have a single element, just return that.
    // if there's no matched elements, return a nodeList to chain from
    // else return the NodeList collection from qSA
    return length === 1 ? r[0] : r;
  };

  // -------------------------------------------
  // LOOPING
  // -------------------------------------------
  //    $('p').forEach(function (el, index) {
  //      console.log(el.innerHTML);
  //    });
  // -------------------------------------------

  nodeList[forEach] = each;

  // -------------------------------------------
  // EVENTS
  // -------------------------------------------
  // we have to explicitly add a window.on as it's not included
  // in the Node object.
  // -------------------------------------------
  //  $('p:first-child a').on('click', function (event) {
  //    event.preventDefault();
  //    // do something else
  //  });
  // -------------------------------------------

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

  // -------------------------------------------
  // TRIGGER
  // -------------------------------------------
  // we save a few bytes (but none really in compression)
  // by using [trigger] - really it's for consistency in the
  // source code.
  // -------------------------------------------
  //    $("#toto a").trigger("click");
  // -------------------------------------------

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

  // -------------------------------------------
  // DELEGATE
  // -------------------------------------------
  // usage: $('body').delegate('li > a', 'click', fn);
  // -------------------------------------------

  node.delegate = function (selector, event, fn) {
    var matches = this.mozMatchesSelector || this.webkitMatchesSelector || this.oMatchesSelector || this.matchesSelector || (function (selector) {
      // support IE10 (basically)
      var target = this,
          elements = $(selector),
          match = false;
      if (elements instanceof NodeList) {
        elements.forEach(function (el) {
          if (el === target) match = true;
        });
      } else if (elements === target) {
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

  // $.on and $.trigger allow for pub/sub type global
  // custom events.
  $.on = node.on.bind(dummy);
  $[trigger] = node[trigger].bind(dummy);

  return $;
})(document, this);