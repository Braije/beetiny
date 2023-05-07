/**
 * TRIGGER EVENTS
 *
 * @param dom
 * @param name
 * @param args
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
