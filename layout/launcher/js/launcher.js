
  const { ipcRenderer: ipc, remote } = require('electron')
  const webview = document.querySelector('webview')
  const _status = document.querySelectorAll("#check li")

  // TODO: use env for path.
  const env = remote.getGlobal('env')

  /**
   * PROCESS
   * - https://webgate.ec.europa.eu/cas/login?service=http://localhost.europa.eu:3000/form/ecas/
   */

  var current = 1;

  // Init process checking.
  window.addEventListener("load", () => {
    setTimeout(() => {
      webview.src = "https://www.google.com"
    }, 250);
  })

  // Failed check.
  webview.addEventListener("did-fail-load", () => {

    // Internet
    if (current === 1) {
      _status[0].classList.remove("process")
      _status[0].classList.add("error")
    }

    // Betiny Server
    else if (current === 2) {
      _status[1].classList.remove("process")
      _status[1].classList.add("error")
    }

    // Ecas service
    else if (current === 3) {
      _status[2].classList.remove("process")
      _status[2].classList.add("error")
    }

    // Stop throttle.
    current = false;

    // Stop view.
    webview.src = "about:blank"

  });

  // Success check.
  webview.addEventListener("did-finish-load", () => {

    // webview.executeJavaScript('console.log("qdmlkfjqdmflkj")')
    // webview.openDevTools();
    // webview.src = "https://www.google.com"

    // Internet
    if (current === 1) {
      current++;
      _status[0].classList.remove("process")
      _status[0].classList.add("success")
      _status[1].classList.add("process")
      setTimeout(() => {
        webview.src = "http://localhost.europa.eu:3000/form/ecas/"
      },250)
    }

    // Betiny Server
    else if (current === 2) {
      current++;
      _status[1].classList.remove("process")
      _status[1].classList.add("success")
      _status[2].classList.add("process")
      setTimeout(() => {
        webview.src = "https://webgate.ec.europa.eu/cas/login?service=http://localhost.europa.eu:3000/form/ecas/"
      },250)
    }

    // Ecas service (last position because we need it after)
    else if (current === 3) {
      current++;
      _status[2].classList.remove("process")
      _status[2].classList.add("success")

      // Stop throttle.
      current = false;

      // Stop view.
      webview.src = "about:blank"

      setTimeout(() => {
        ipc.send("launcher_ok")
      }, 250)

    }

  });
