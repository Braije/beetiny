
var switchFrame = id => {

  // Get target.
  var target = id;

  // Check target?
  var exist = document.querySelector("#frame_" + target);

  // Show iframe.
  if (exist) {
    exist.style.display = "block";
  }

  // Create a new one.
  else {

    var iframe = document.createElement("iframe");

    iframe.src = "../" + target + "/" + target + ".html";
    iframe.id = "frame_" + target;

    document.querySelector("#content").appendChild(iframe);

  }

};

const init = () => {

  [].forEach.call(document.querySelectorAll("input[name='panel']"), (input) => {

    input.onchange = () => {

      // Hide all previous frame.
      [].forEach.call(document.querySelectorAll("#content iframe"), (iframe) => {
        iframe.style.display = "none";
      });

      switchFrame(input.id);

    };

  });

  let current_frame = document.querySelector("input[name='panel']:checked");
  if (current_frame) {
    switchFrame(current_frame.id);
  }

  let userControl = document.querySelector('[aria-controls="userpanel"]');
  let userPanel = document.querySelector("#userpanel");
  let body = document.querySelector('body');

  userControl.onclick = () => {

    let isExpanded = userControl.getAttribute('aria-expanded');

    if (isExpanded === 'false') {
      userPanel.style.right = "0px";
      userControl.setAttribute('aria-expanded', 'true');
      body.classList.add('show-user-panel');
    }
    else {
      userPanel.removeAttribute('style');
      userControl.setAttribute('aria-expanded', 'false');
      body.classList.remove('show-user-panel');
    }

  };

};

init();

/*
api.ipc.invoke("getInfo").then(cfg => {
  console.log("getInfo", cfg);
});
*/
