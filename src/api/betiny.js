/**
 * Betiny components - Braije Christophe 2021
 * Welcome on my POC of custom web component manager.
 * It's a light re-usable components based on single
 * file that can be drive by any exotic markup.
 */

((config = {

  url: '/src/components/{name}.html',
  name: "BETINY",
  namespace: ""

}) => {

  /**
   * REFERENCES
   */

  window["store"] = {};
  window["local"] = {};
  window["private"] = {};

  // Use to minify and compile css from components.
  let css = [];

  // Current name of tag process.
  let current = false;

  // Use to store reference template as STRING for each component tags.
  window["components"] = {};

  // Easy and fast way to make the distinction between official tags.
  const tags = 'a,abbr,acronym,address,applet,area,article,aside,audio,b,base,basefont,bdi,bdo,bgsound,big,blink,' +
    'blockquote,body,br,button,canvas,caption,center,cite,code,col,colgroup,content,data,datalist,dd,decorator,del,' +
    'details,dfn,dir,div,dl,dt,element,em,embed,fieldset,figcaption,figure,font,footer,form,frame,frameset,' +
    'h1,h2,h3,h4,h5,h6,head,header,hgroup,hr,html,i,iframe,img,input,ins,isindex,kbd,keygen,label,legend,li,link,' +
    'listing,main,map,mark,marquee,menu,menuitem,meta,meter,nav,nobr,noframes,noscript,object,ol,optgroup,option,' +
    'output,p,path,param,plaintext,pre,progress,q,rp,rt,ruby,s,samp,script,section,select,shadow,small,source,spacer,span,' +
    'strike,strong,style,sub,summary,sup,svg,table,tbody,td,template,textarea,tfoot,th,thead,time,title,tr,track,' +
    'tt,u,ul,var,video,wbr,xmp';

  // Use as playground to construct and build the new tag container.
  const cache = document.createElement('div');

  /**
   * TEMPLATE - FORMAT
   * Collection of methods to format placeholder based on this notation {function:placeholder}
   */

  const format = {
    lowercase: s => {
      return s.toLowerCase();
    },
    uppercase: s => {
      return s.toUpperCase();
    },
    number: s => {
      let n = Number(s);
      return (n || n === 0) ? n : '';
    },
    id: () => {
      return "_" + Math.random().toString(36).substr(2, 16);
    },
    boolean: s => {
      return !!s;
    },
    code: s => {
      return "<pre>" + JSON.stringify(s, "\n", 2) + "</pre>"
    }
  };

  /**
   * REGISTER
   * Allow you to bind method on specific component name.
   *
   * @param config {object} - Methods collection as object.
   */

  const register = config => {

    components[current] = {
      ...{
        template: components[current].template,
        on: on,
        fire: fire,
        once: once
      },
      ...config
    };

    //console.log("register current", current, config, components[current]);

  };

  /**
   * COLLECT
   * Collect the first exotic tag and forward to the process method.
   */

  const collect = () => {
    let found = false;
    let collection = document.querySelectorAll('body *');
    for(let i = 0; i < collection.length; i++) {
      let obj = collection[i];
      if (tags.indexOf(obj.tagName.toLowerCase()+",") < 0) {
        found = true;
        process(obj);
        break;
      }
    }
    if (!found) {
      end();
    }
  };

  /**
   * PROCESS
   * Load the file component and extract template, style and js.
   * - Append style to body (unique).
   * - Append js to body as BLOB (unique and secure)
   * - Cache template reference as STRING.
   * - On success, forward to RENDER method.
   * - On error, forward to SKIP method.
   *
   * @param elm {object} - Tag source element as DOM.
   */

  const process = elm => {

    let ref = elm.tagName.toLowerCase();

    current = ref;

    if (components[ref]) {
      return render(elm, components[ref]);
    }

    /**
     * GET COMPONENTS FILE
     */

    fetch(config.url.replace("{name}", ref), {

      withCredentials: true

    }).then(response => {

      if (!response.ok) {
        return skip(elm, 'File "' + current + '" not found');
      }

      response.text().then(body => {

        let tmp = document.createElement('div');
        tmp.innerHTML = body;

        let template = tmp.querySelector('template');
        let style = tmp.querySelector('style');
        let code = tmp.querySelector('script');

        if (!template) {
          return skip(elm, "Template not found");
        }

        components[ref] = {
          template: (template) ? template.innerHTML : ''
        };

        if (style) {
          css.push(style.innerHTML);
        }

        if (code) {
          let blob = new Blob([code.innerHTML], {type: 'text/javascript'});
          let script = document.createElement('script');
          script.type = 'text/javascript';
          script.onload = () => render(elm, components[ref]);
          document.body.appendChild(script);
          script.src = window.URL.createObjectURL(blob);
        }
        else {
          render(elm, components[ref]);
        }

      }).catch(e => skip(elm, e.message))

    }).catch(e => skip(elm, e.message));

  };

  /**
   * SKIP
   * Simply remove the source TAG from the DOM, drop a message and continue.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param msg {string} - Error message.
   */

  const skip = (elm, msg) => {
    elm.outerHTML = "";
    collect();
    console.error(msg);
  };

  /**
   * RENDER
   * Perform the replacement of TAG source by template file.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param params {object} - Properties from file (template)
   */

  const render = (elm, params) => {

    let ref = elm.tagName.toLowerCase();

    // Collect attributes and content.
    let properties = {
      slot: elm.innerHTML,
    };
    [...elm.attributes].forEach(attr => {
      let nodeName = attr.nodeName;
      //let cleanName = nodeName.startsWith(':') ? nodeName.split(':')[1] : nodeName;
      properties[nodeName] = attr.nodeValue;
    });

    // Source template as STRING to DOM.
    cache.innerHTML = params.template;

    // Use properties and content as placeholders.
    replace(cache, properties);

    // Get DOM reference from MAIN ROOT container.
    let instance = cache.querySelector('*');

    // Bind properties for later usage?
    instance.params = properties;
    instance.original = elm;

    // Move it after the original component tag.
    elm.after(instance);

    // Remove the original from the process.
    elm.remove();

    /**
     * INIT AND RENDER
     */

    if (components[ref]) {

      if (components[ref].init) {
        components[ref].init();
      }

      if (components[ref].render) {
        //template(instance, properties);
        components[ref].render(instance, properties);
      }
    }

    /**
     * SURVEY
     * TODO:
     */

    let refClean = ref.replace(/-/g,'');

    // Register local entry.
    window["local"][refClean] = ObservableSlim.create({
      name: refClean
    } , false, function (changes) {

      var change = changes[0];

      // name = "spaceslist".
      var name = change.proxy.name;

      // ref = "spaces-list".
      if (components[ref] && components[ref].update) {
        components[ref].update(change);
      }

    });

    collect();

  };

  /**
   * END
   */

  const end = () => {

    console.log("BETINY END", window.local, window.components["spaces-list"]);

    /**
     * CSS MINIFY AND COMPILE
     * TODO: Optimize later :p
     */

    let minifyCSS = css.join(' ')
        .replace(/\n/ig,'')
        .replace(/\s\s+/g, ' ')
        .replace(/ ?(}|:|;|{) /g,'$1');

    let blob = new Blob( [minifyCSS], {type: 'text/css'});
    let script = document.createElement('link');
    script.rel = 'stylesheet';
    document.body.appendChild(script);
    script.href = window.URL.createObjectURL(blob);

    /**
     * PROPAGATE EVENT
     */

    window[config.name].fire("betinyEnd", components);
  };

  /**
   * TEMPLATE - REPLACE
   * Process only STRING || BOOLEAN || NUMBER
   * Replace {placeholder} || {function:placeholder} by json[placeholder_name] value
   * One deep level at time to replace, no recursive here!
   *
   * @param dom {object} - template dom reference
   * @param json {object} - placeholders collection
   */

  const replace = (dom, json) => {

    dom.innerHTML = dom.innerHTML.replace(/{([\w_\-\:]+)}/g, (key, name) => {

      // Convert {xxx:placeholder} => ["xxx","placeholder"].
      let w = name.split(':');
      let method = w[0];
      let v = (w.length > 1) ? json[w[1]] : json[w[0]];

      // Exception to display OBJECT as string presentation.
      if (method === 'code' && v) {
        return format[method](v, name);
      }

      if (Array.isArray(v) || typeof v === 'object') {
        return key;
      }

      if ((v || v === false) && typeof format[method] === 'function') {
        return format[method](v, name);
      }

      return  v || key;

    });

  };

  /**
   * TEMPLATE - DATA IF
   *
   * @param dom {object} - template dom reference
   * @param json {object} - placeholders collection
   */

  const dataIf = (dom, json) => {

    dom.querySelectorAll("[data-if]").forEach( (elm, index) => {

      let v = elm.getAttribute("data-if");
      let c = v.startsWith('!');

      // Is not!
      if (c) {
        v = v.split('!')[1];
      }

      // The.node.value.
      v = v.split(".").reduce((prev, curr) => {
        return prev && prev[curr];
      }, json);

      // {!placeholder}
      if ((!v && v !== false && !c) || (v && c)) {
        elm.remove();
      }

      elm.removeAttribute("data-if");

    });

  };

  /**
   * TEMPLATE - DATA REPEAT
   *
   * @param dom {object} - template dom reference
   * @param json {object} - placeholders collection
   */

  const dataRepeat = (dom, json) => {

    dom.querySelectorAll("[data-for]").forEach( elm => {

      let v = elm.getAttribute("data-for");
      let d = json[v] || [];
      let o = typeof d[0] === 'object';

      elm.removeAttribute("data-for");

      // Clone.
      d.forEach(entry => {

        let c = elm.cloneNode(true);

        elm.before(c);

        if (o) {

          let re = new RegExp('(\"|{)'+v+'.', 'g');

          c.innerHTML = c.innerHTML.replace(re, '$1');

          dataIf(c, entry);
          replace(c, entry);
          dataRepeat(c, entry);

        }

        // [1,2,3] => {.}{.}{.}
        else {

          c.innerHTML = c.innerHTML.replace(/{([\w_\-\.\:]+)}/g, (key, name) => {
            return (!o) ? entry : name.split(".").slice(1).reduce((prev, curr) => {
              return prev && prev[curr];
            }, entry);
          });

        }

      });

      elm.remove();

    });

  };

  /**
   * TEMPLATE
   *
   * @param container
   * @param data
   * @returns {string|string|*}
   */

  const template = (container, data) => {

    replace(container, data);
    dataIf(container, data);
    dataRepeat(container, data);

    // container.innerHTML = container.innerHTML.replace(/{([\w_\-\.\:]+)}/g, '')
    // .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '')
    // .replace(/(<!--.*?-->)|(<!--[\S\s]+?-->)|(<!--[\S\s]*?$)/g, '');

    return container.outerHTML;

  };


  /**
   * BEFORE START
   * TODO: Get global object from storage or set a new one.
   * TODO: let user manage themself this part !
   */

  const beforeCollect = () => {

    // TEST.
    window["private"] = {
      login: false
    };

    collect();

  };


  /**
   * EVENTS
   * An event collection to propagate events and catch them.
   */

  const on = (...args) => {
    return this.addEventListener(...args);
  };
  const fire = (name, params = {}) => {
    return this.dispatchEvent(new CustomEvent(name, { detail: params }));
  };
  const once = (...args) => {
    return this.addEventListener(...args, { once: true });
  };

  /**
   * PUBLIC
   */

  window[config.name] = {
    collect: collect,
    template: template,
    register: register,
    on: on,
    fire: fire,
    once: once
  };

  /**
   * PROCESS
   */

  window.addEventListener('load', beforeCollect);

})();
