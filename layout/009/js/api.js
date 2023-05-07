/**
 * CUSTOM TRIVIAL API FOR SHARAMIZ.
 */

/**
 * IFRAME ALIASING
 */

var editor = editor || top.editor;

/**
 *
 * @param t
 * @param e
 * @returns {*}
 */

var template = function (t, e) {
  return t.replace(/{([\w_\-]+)}/g, function (k, n) {
    return e[n] || "";
  });
};

/**
 *
 * @param n
 * @param t
 */

var before = function (n, t) {
  (t.parentNode) ? t.parentNode.insertBefore(n, t) : "";
};

/**
 *
 * @param n
 * @param t
 */

var after = function (n, t) {
  var p = t.parentNode;
  (p.lastchild === t) ? p.appendChild(n) : p.insertBefore(n, t.nextSibling);
};

/**
 * Trigger.
 *
 * Force event on specific dom object.
 *
 * @param dom - dom element
 * @param name - events name
 * @param args - args
 */

var trigger = function (dom, name, args) {
  var e, v = document.createEvent;
  if (v) {
    e = document.createEvent("HTMLEvents");
    e.initEvent(name, true, true);
  }
  else {
    e = document.createEventObject();
    e.eventType = name;
  }
  e.eventName = name;
  e.parameters = args || false;
  if (v) {
    dom.dispatchEvent(e);
  }
  else {
    dom.fireEvent("on" + e.eventType, e);
  }
};

/**
 *
 * @param config
 * @returns {string}
 */

var form = function (config) {

  var form = '';
  var template = [
    '<div class="wt-row">',
    '<div class="wt-col-info"><h2>{title}</h2> {description}</div>',
    '<div class="wt-col-form">'
  ].join('');

  [].forEach.call(config, function (field) {

    if (field.type === 'text') {
      form += $wt.template([ template,
        '<input type="text" name="{name}" value="{value}">',
        '</div></div>'
      ].join(''), {
        title: field.title,
        description: field.description,
        name: field.name,
        value: field.default
      });
    }

    else if (field.type === 'textarea') {
      form += $wt.template([
        '<div class="wt-row">',
        '<div class="wt-col-info"><h2>{title}</h2> {description}</div>',
        '<div class="wt-col-form"><textarea name="{name}">{value}</textarea></div>',
        '</div>'
      ].join(''), {
        title: field.title,
        description: field.description,
        name: field.name,
        value: field.default
      });
    }

    else if (field.type === 'checkbox') {
      form += $wt.template([
        '<div class="wt-row">',
        '<div class="wt-col-info"><h2>{title}</h2> {description}</div>',
        '<div class="wt-col-form">',
        '<input type="checkbox" id="c_{id}" name="{name}" {checked}>',
        '<label for="c_{id}"><span>{title}</span></label>',
        '</div>',
        '</div>'
      ].join(''), {
        id: $wt.id(),
        title: field.title,
        description: field.description,
        name: field.name,
        checked: (field.default) ? 'checked="checked"' : ''
      });
    }

    else if (field.type === 'select') {
      form += $wt.template([
        '<div class="wt-row">',
        '<div class="wt-col-info"><h2>{title}</h2> {description}</div>',
        '<div class="wt-col-form"><select name="{name}">{options}</select></div>',
        '</div>'
      ].join(''), {
        title: field.title,
        description: field.description,
        name: field.name,
        options: (function(){
          var options = '';
          [].forEach.call(field.list, function (item) {
            options += $wt.template('<option value="{value}" {selected}>{text}</option>', {
              text: item.text,
              value: item.value,
              selected: (item.value == field.default) ? 'selected="selected"' : ''
            });
          });
          return options;
        })()
      });
    }

    else if (field.type === 'radio') {
      form += $wt.template([
        '<div class="wt-row">',
        '<div class="wt-col-info"><h2>{title}</h2> {description}</div>',
        '<div class="wt-col-form">{radio}</div>',
        '</div>'
      ].join(''), {
        title: field.title,
        description: field.description,
        radio: (function(){
          var radio = '';
          [].forEach.call(field.list, function (item) {
            radio += $wt.template([
              '<input type="radio" id="r_{id}" name="{name}" value="{value}" {checked}>',
              '<label for="r_{id}">{text}</label>'
            ].join(''), {
              name: field.name,
              text: item.text,
              value: item.value,
              checked: (item.value == field.default) ? 'checked="checked"' : '',
              id: $wt.id()
            });
          });
          return radio;
        })()
      });
    }

  });
  return form;
};

/**
 *
 * @param e - elm
 * @param t - to
 * @param d - duration
 * @param c - callback
 */

var toScroll = function (e, t, d, c) {

  Math.easeInOutQuad = function (t, b, c, d) {
    t /= d / 2;
    if (t < 1) {
      return c / 2 * t * t + b;
    }
    t--;
    return (-c / 2 * (t * (t - 2) - 1) + b);
  };
  var self = this,
    ss = e.scrollTop,
    hh = t - ss,
    cc = 0,
    ii = 10,
    aa = function () {
      cc += ii;
      var val = Math.easeInOutQuad(cc, ss, hh, d);
      e.scrollTop = val;
      if (cc < d) {
        setTimeout(aa, ii);
      }
      else {
        self.stopScroll = false;
        if (typeof c === "function") {
          c();
        }
      }
    };
  self.stopScroll = true;
  aa();

};

/**
 * ON.
 *
 * Allow you to bind any event on element.
 *
 * @EXAMPLE
 * $wt.on(window,"load", fnc);
 *
 * @param o -> object -> ex: window
 * @param e -> events -> ex: load
 * @param f -> function -> ex: toto -> function toto() {...}
 */

var on = function (o, e, f) {
  (e === "load" && document.readyState === "complete") ? f() : (o.addEventListener) ? o.addEventListener(e, f, {passive: true}) : "";
};

/**
 * URL PARAMS
 * @param s
 */

var getUrlParams = function (s) {
  var p = {};
  (s || window.location.search).replace(/[?&]+([^=&]+)=([^&]*)/gi, function (str, key, value) {
    value = decodeURIComponent(value);
    if (key.indexOf("[") !== -1) {
      var k = key.replace("[]", "");
      if (!p[k]) {
        p[k] = [];
      }
      p[k].push(value);
    }
    else {
      p[key] = value;
    }
  });
  return p;
};


/**
 * Merge params.
 * Merge 2 json together recursively.
 * @param defaultJSON
 * @param customJSON - json overwrite value of defaultJSON
 */

var merge = function (defaultJSON, customJSON) {

  (function recursive(a, b) {
    for (var k in b) {
      if (b.hasOwnProperty(k)) {
        if (a[k] === null) {
          a[k] = undefined;
        }
        if (typeof b[k] === "function" || typeof b[k] === "string" || typeof b[k] === "number" || typeof b[k] === "boolean" || b[k] === null ||
          (typeof b[k] === "object" && (typeof a[k] === "string" || typeof a[k] === "number" || typeof a[k] === "boolean"))) {
          a[k] = b[k];
        }
        else if (typeof b[k] === "object") {
          if (!a[k]) {
            if (b[k].length !== undefined) {
              a[k] = [];
            }
            else {
              a[k] = {};
            }
          }
          recursive(a[k], b[k]);
        }
      }
    }
  }(defaultJSON, customJSON));

  return defaultJSON;

};

/**
 * ENCODE
 * - ucs-2 string to base64 encoded ascii
 * @param str
 *  USAGE
 *    encode('✓ à la mode'); // 4pyTIMOgIGxhIG1vZGU=
 *    encode('I \u2661 Unicode!'); // SSDimaEgVW5pY29kZSE=
 * @returns {string}
 */

var encode = function (str) {
  return window.btoa(unescape(encodeURIComponent(str)));
};

/**
 * DECODE
 * - base64 encoded ascii to ucs-2 string
 * @param str
 *  USAGE
 *    decode('4pyTIMOgIGxhIG1vZGU='); // "✓ à la mode"
 *    decode('SSDimaEgVW5pY29kZSE='); // "I ♡ Unicode!"
 * @returns {string}
 */

var decode = function (str) {
  return decodeURIComponent(escape(window.atob(str)));
};
