/**
 * Betiny components - Braije Christophe 2021
 * Welcome on my POC of custom web component manager.
 * It's a light re-usable components based on single
 * file that can be drive by any exotic markup.
 *
 * TODO: collect on domchange :p
 */

((config = {

  url: '/src/components/{name}.html',
  name: "BETINY"

}) => {

  /**
   * REFERENCES
   */

  window["store"] = {};
  window["local"] = {};
  window["private"] = {};

  // Use to store reference template as STRING for each component tags.
  window["components"] = {};

  // Use to minify and compile css from components.
  let css = [];

  // Use for stats.
  let js = [];

  // Current name of tag process.
  let current = false;

  // Easy and fast way to make the distinction between official tags.
  let tags = 'a,abbr,acronym,address,applet,area,article,aside,audio,b,base,basefont,bdi,bdo,bgsound,big,blink,' +
    'blockquote,body,br,button,canvas,caption,center,cite,code,col,colgroup,content,data,datalist,dd,decorator,del,' +
    'details,dfn,dir,div,dl,dt,element,em,embed,fieldset,figcaption,figure,font,footer,form,frame,frameset,' +
    'h1,h2,h3,h4,h5,h6,head,header,hgroup,hr,html,i,iframe,img,input,ins,isindex,kbd,keygen,label,legend,li,link,' +
    'listing,main,map,mark,marquee,menu,menuitem,meta,meter,nav,nobr,noframes,noscript,object,ol,optgroup,option,' +
    'output,p,path,param,plaintext,pre,progress,q,rp,rt,ruby,s,samp,script,section,select,shadow,small,source,spacer,span,' +
    'strike,strong,style,sub,summary,sup,svg,table,tbody,td,template,textarea,tfoot,th,thead,time,title,tr,track,' +
    'tt,u,ul,var,video,wbr,xmp,';

  // Use as playground to construct and build the new tag container.
  const cache = document.createElement('div');

  /**
   * RENDER - COLLECT
   * Collect the first exotic tag and forward to the process method.
   */

  const collect = () => {

    let found = false;
    let collection = document.querySelectorAll('body *');
    for(let i = 0; i < collection.length; i++) {
      let obj = collection[i];
      if (tags.indexOf(obj.tagName.toLowerCase()+",") < 0) {
        found = true;
        extract(obj);
        break;
      }
    }
    if (!found) {
      end();
    }
  };

  /**
   * RENDER - EXTRACT
   * Load the file component and extract template, style and js.
   * - Append style to body (unique).
   * - Append js to body as BLOB (unique and secure)
   * - Cache template reference as STRING.
   * - On success, forward to RENDER method.
   * - On error, forward to SKIP method.
   *
   * @param elm {object} - Tag source element as DOM.
   */

  const extract = elm => {

    console.log("\nCOLLECT");
    console.log("   ├─── FOUND\t  ", elm);

    let ref = elm.tagName.toLowerCase();

    current = ref;

    // Already process.
    if (components[ref]) {
      //console.log("   └─── PROCESS");
      //console.log("         │");
      return render(elm, components[ref]);
    }

    let filePath = config.url.replace("{name}", ref.split('-').join('/'))

    console.log("   ├─── LOAD\t\t", filePath);

    // Get component file definition.
    fetch(filePath).then(response => {

      // Not found.
      if (!response.ok) {
        return skip(elm, 'File "' + current + '" not found');
      }

      // Process.
      response.text().then(body => {

        cache.innerHTML = body;

        let template = cache.querySelector('template');
        let style = cache.querySelector('style');
        let code = cache.querySelector('script');
        let log = [];

        // Mandatory!?
        // TODO: really need as mandatory?
        if (!template) {
          return skip(elm, "Template not found");
        }

        log.push("Template");

        // Store style to inject later in the page in one step.
        if (style) {
          css.push(style.innerHTML);

          log.push("Style");
        }

        // TODO: REGISTER SOME METHODS.
        initiate({
          build: template,
          template: (template) ? template.innerHTML : '',
          on: on,
          off: off,
          fire: fire,
          once: once
        });

        // Register method from user then render.
        if (code) {

          js.push(code.innerHTML);

          let blob = new Blob([code.innerHTML], {type: 'text/javascript'});
          let script = document.createElement('script');
          script.type = 'text/javascript';
          script.onload = () => render(elm, components[ref]);
          document.body.appendChild(script);
          script.src = window.URL.createObjectURL(blob);

          log.push("Script");
        }

        console.log("   ├─── EXTRACT");

        if (log.length) {
          console.log("   │     │");
          log.map((key, index) => {
            if (index === log.length - 1) {
              console.log("   │     └─── ─ ─ ─\t", key);
            }
            else {
              console.log("   │     ├─── ─ ─ ─\t", key);
            }
          });
          console.log("   │");
        }

        // No register then render.
        if (!code) {
          render(elm, components[ref]);
        }

      }).catch(e => skip(elm, e.message))

    }).catch(e => skip(elm, e.message));

  };

  /**
   * RENDER - SKIP
   * Simply remove the source TAG from the DOM, drop a message and continue.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param msg {string} - Error message.
   */

  const skip = (elm, msg) => {

    // Remove the original from the process.
    elm.remove();
    collect();
    console.error(msg);
  };

  /**
   * RENDER - RENDER
   * Perform the replacement of TAG source by template file.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param params {object} - Properties from file (template)
   */

  const render = (elm, params) => {

    // Tag name.
    let ref = elm.tagName.toLowerCase();

    // Collect attributes and content.
    let properties = {
      slot: elm.innerHTML,
    };

    // Use any attributes as properties.
    [...elm.attributes].forEach(attr => {
      properties[attr.nodeName] = attr.nodeValue;
    });

    // Source template as STRING to DOM.
    cache.innerHTML = params.template;

    // Get DOM reference from MAIN ROOT container.
    let instance = cache.querySelector('*');

    current.dom = instance;

    // Move it after the original component tag.
    elm.after(instance);

    // Remove the original from the process.
    elm.remove();

    /**
     * INIT AND RENDER
     */

    if (components[ref].render) {
      //template(instance, properties);

      if (!components[ref].init) {
        console.log("   └─── PROCESS 2");
        console.log("         │");
      }

      console.log("         ├─── ─ ─ ─  RENDER");

     components[ref].render(instance, properties);
    }
    else if (!components[ref].init) {
      console.log("   └─── PROCESS 3");
      console.log("         │");
    }

    // Use properties and content as placeholders.
    replace(instance, properties);
    console.log("         ├─── ─ ─ ─\t APPLY");

    /**
     * SURVEY
     * TODO:
     */

    /*
    if (window.ObservableSlim) {

      let refClean = ref.replace(/-/g, '');

      // Register local entry.
      window["local"][refClean] = ObservableSlim.create({
        name: refClean
      }, false, function (changes) {

        let change = changes[0];

        // ref = "spaces-list".
        if (components[ref] && components[ref].update) {
          components[ref].update(change);
        }

      });

    }

    /* */

    /**
     * END PROCESS
     */

    console.log("         └─── ─ ─ ─\t END");

    // PROCESS NEXT.
    collect();

  };

  /**
   * RENDER - REGISTER
   * Allow you to bind method on specific component name.
   *
   * @param config {object} - Methods collection as object.
   */

  const register = (config) => {

    let methods =  Object.keys(config);

    if (methods.length) {

      console.log("   ├─── EXTEND \t\t", "components[" + current + "]");
      console.log("   │     │");

      methods.map((key, index) => {
        if (index === methods.length - 1) {
          console.log("   │     └─── ─ ─ ─\t", key);
        }
        else {
          console.log("   │     ├─── ─ ─ ─\t", key);
        }
      });

      console.log("   │");

    }

    _record(config);

  };

  /**
   * BIND SYSTEM METHOD
   *
   * @param config
   */

  const initiate = config => {

    let methods =  Object.keys(config);

    console.log("   ├─── REGISTER \t", "components[" + current + "]");

    if (methods.length) {
      console.log("   │     │");
      methods.map((key, index) => {
        if (index === methods.length - 1) {
          console.log("   │     └─── ─ ─ ─\t", key);
        }
        else {
          console.log("   │     ├─── ─ ─ ─\t", key);
        }
      });
      console.log("   │");
    }

    _record({
      ...{},
      ...config
    });

  };

  const _record = config => {

    components[current] = {
      ...components[current],
      ...config
    };

    /**
     * INIT
     */

    if (components[current].init) {

      console.log("   └─── PROCESS 1");
      console.log("         │");
      console.log("         ├─── ─ ─ ─  INIT");
      components[current].init();
    }

  };

  /**
   * RENDER - END
   */

  const end = () => {

    console.log("\n  END ");
    console.log("   ├─── PROXY\t\t", window.local);
    console.log("   ├─── CSS\t\t\t", css.length);
    console.log("   ├─── JS\t\t\t", js.length);
    console.log("   └─── COMPONENTS\t", Object.keys(components).length);

    /**
     * CSS MINIFY AND COMPILE
     * TODO: Optimize later :p
     */

    if (css.length) {
      let minifyCSS = css.join(' ')
          .replace(/\n/ig, '')
          .replace(/\s\s+/g, ' ')
          .replace(/ ?(}|:|;|{) /g, '$1');

      let blob = new Blob([minifyCSS], {type: 'text/css'});
      let script = document.createElement('link');
      script.rel = 'stylesheet';
      document.body.appendChild(script);
      script.href = window.URL.createObjectURL(blob);

      // Reset.
      css = [];
    }

  };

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
    collect();
  };

  /**
   * EVENTS
   * An event collection to propagate events and catch them.
   */

  const on = (...args) => {
    return this.addEventListener(...args);
  };
  const off = (...args) => {
    return this.removeEventListener(...args);
  };
  const fire = (name, params = {}) => {
    return this.dispatchEvent(new CustomEvent(name, { detail: params }));
  };
  const once = (...args) => {
    return this.addEventListener(...args, { once: true });
  };

  /**
   * EXPOSE API
   */

  window[config.name] = {

    collect: collect,
    // template: template,
    register: register,
    on: on,
    off: off,
    fire: fire,
    once: once
  };

  /**
   * PROCESS
   */

  window.addEventListener('load', beforeCollect);

})();
