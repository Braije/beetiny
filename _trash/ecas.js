/**
 * ECAS MODULE 1.0 - Braije Christophe 2021
 * Allow you to retrieve user info base from ecas login API.
 * The JSON is store with a session cookie.
 *
 * @param config {object} - JSON parameters.
 *
 *  {
 *    redirect: (optional) - string url
 *    success: (mandatory) - callback function on success
 *    error: (optional) - callback function on error
 *  }
 */

var ecas = function (config) {

    // Default parameters.
    var params = merge({
      redirect: location.href,
      success: function () {},
      error: false
    }, config);

    // Session cookie that will be also use to store the user information as BASE64 encoding.
    var cookie = $wt.cookie.get('wtecas');

    // Ticket url parameter return by ECAS.
    var ticket = $wt.urlParams.ticket;

    // Url use to request login.
    var url = 'https://webgate.ec.europa.eu/cas/login?userDetails=true&groups="*"&service=' + encodeURIComponent(params.redirect);

    // Url to get user information base from ticket number.
    var getUserInfoURL = $wt.template([
      'https://webgate.ec.europa.eu/cas/serviceValidate?userDetails=true&groups="*"',
      '&ticket={ticket}&getinfo=true&service={redirect}',
    ].join(''), {
      ticket: ticket,
      redirect: encodeURIComponent($wt.url.params.remove('ticket', params.redirect))
    });

    /***
     * ALREADY LOG
     * Return the session cookie decode value.
     */

    if (cookie) {
      params.success(JSON.parse(atob(cookie)));
    }

    /**
     * RECEIVED TICKET
     * The response from ECAS append "ticket" on url.
     * We re-use it this ticket to perform a second request to retrieve
     * user information.
     */

    else if (ticket) {

      $wt.getFile({
        type: "xml",
        url: getUserInfoURL,
        success: function (response) {

          /**
           * EXTRACT INFORMATION FROM XML RESPONSE AS STRING
           */

          // Remove formatting.
          var xml = response.replace(/cas:/g,'');

          // Convert to dom.
          var temp = document.createElement("div");
          temp.innerHTML = xml;

          // Tags we needed.
          var tags = [
            "assuranceLevel",
            "email",
            "user",
            "firstname",
            "lastname",
            "telephoneNumber"
          ];

          // Populate final (IE9+).
          var final = {};
          [].forEach.call(temp.querySelectorAll(tags.join(',')), function (node) {
            var nodeValue = node.innerText;
            var nodeName = node.tagName.toLowerCase();
            final[nodeName] = (!isNaN(nodeValue)) ? Number(nodeValue) : nodeValue;
          });

          if (final['assuranceLevel'] < 30) {
            alert('Only inter-institutional account are allowed');

            return;
          }

          $wt.cookie.set({
            name: "wtecas",
            value: btoa(JSON.stringify(final))
          });

          params.success(final);

        },

        error: function () {
          if (typeof params.error === 'function') {
            params.error();
          }
          else {
            console.log('ECAS service is not accessible for the moment. Please try later.');
          }
        }

      });

    }

    // Ask login to received ticket.
    else {
      location.href = url;
    }

  };