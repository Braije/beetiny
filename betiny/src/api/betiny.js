/**
 * Betiny components - Braije Christophe 2021
 * Welcome on my POC of custom web component manager.
 * It's a light re-usable components based on single
 * file that can be drive by any exotic markup.
 *
 * TODO: collect on domchange :p
 */

((config = {

  name: "BETINY",

  url: '/betiny/src/components/{name}.tpl',

  tags: 'a,abbr,acronym,address,applet,area,article,aside,audio,b,base,basefont,bdi,bdo,bgsound,big,blink,' +
      'blockquote,body,br,button,canvas,caption,center,cite,code,col,colgroup,content,data,datalist,dd,decorator,del,' +
      'details,dfn,dir,div,dl,dt,element,em,embed,fieldset,figcaption,figure,font,footer,form,frame,frameset,' +
      'h1,h2,h3,h4,h5,h6,head,header,hgroup,hr,html,i,iframe,img,input,ins,isindex,kbd,keygen,label,legend,li,link,' +
      'listing,main,map,mark,marquee,menu,menuitem,meta,meter,nav,nobr,noframes,noscript,object,ol,optgroup,option,' +
      'output,p,path,param,plaintext,pre,progress,q,rp,rt,ruby,s,samp,script,section,select,shadow,small,source,spacer,span,' +
      'strike,strong,style,sub,summary,sup,svg,table,tbody,td,template,textarea,tfoot,th,thead,time,title,tr,track,' +
      'tt,u,ul,var,video,wbr,xmp,',

  /**
   * STORAGE WRAPPER
   */

  store: {
      set: (name, value) => {
        localStorage.setItem(name, JSON.stringify(value));
      },
      get: (name) => {
        return JSON.parse(localStorage.getItem(name));
      },
      remove: (name) => {
        localStorage.removeItem(name);
      }
  }

}, B, r, a, i, j, e) => {

  /**
   * REFERENCES
   */

  // Use to store reference template as STRING for each component tags.
  let components = {};

  // Use to minify and compile css from components.
  let css = [];

  // Use for stats.
  let js = [];

  // Current name of tag process.
  let current = false;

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
      if (config.tags.indexOf(obj.tagName.toLowerCase()+",") < 0) {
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

    //console.log("\nCOLLECT");
    //console.log("   ├─── FOUND\t  ", elm);

    let ref = elm.tagName.toLowerCase();

    current = ref;

    // Already process.
    if (components[ref]) {
      return render(elm, components[ref]);
    }

    let filePath = config.url.replace("{name}", ref.split('-').join('/'))

    //console.log("   ├─── LOAD\t\t", filePath);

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

        log.push("<template>");

        // Store style to inject later in the page in one step.
        if (style) {
          css.push(style.innerHTML);

          log.push("<style>");
        }

        //
        components[ref] = {
          template: (template) ? template.innerHTML : ''
        };

        // Register method from user then render.
        if (code) {

          js.push(code.innerHTML);

          //let blob = new Blob([code.innerHTML], {type: 'text/javascript'});
          let script = document.createElement('script');
          script.type = 'text/javascript';
          //script.onload = () => render(elm, components[ref]);
          script.innerHTML = code.innerHTML;
          document.body.appendChild(script);
          //script.src = window.URL.createObjectURL(blob);

          log.push("<script>");

          components[ref].script = script;

          render(elm, components[ref]);

        }

        //console.log("   ├─── EXTRACT\t\t", log.join(' '));

        /*if (log.length > 10) {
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
        }*/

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

    //console.log("         ├─── ─ ─ ─  SKIP\t\t", msg);

    // Remove the original from the process.
    elm.remove();

    collect();

  };

  /**
   * RENDER - RENDER
   * Perform the replacement of TAG source by template file.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param params {object} - Properties from file (template)
   */

  const render = (elm, params) => {

    // Collect attributes and content.
    let properties = {
      slot: elm.innerHTML
    };

    // Use any attributes as properties.
    [...elm.attributes].forEach(attr => {
      properties[attr.nodeName] = attr.nodeValue;
    });

    // Source template as STRING to DOM.
    cache.innerHTML = params.template;

    // Get DOM reference from MAIN ROOT container.
    let instance = cache.querySelector('*');

    // Invalid template.
    if (!instance) {
      console.log("Your template doesn't contain any TAG?");
      elm.remove();
      return collect();
    }

    // Move it after the original component tag.
    elm.after(instance);

    // Remove the original from the process.
    elm.remove();

    /**
     * INIT AND RENDER
     */

    //console.log("   └─── PROCESS");
    //console.log("         │");

    // console.log("         ├─── ─ ─ ─  BIND\t\t");

    instance.bind = () => {

      let self = this;
      let cfg = components[current];

      Object.keys(cfg).map(method => {
        self[method] = cfg[method];
      });

      self.elm = instance;
      self.attr = properties;

      self.on = window[config.name].on;
      self.off = window[config.name].off;
      self.fire = window[config.name].fire;
      self.once = window[config.name].once;
      self.collect = window[config.name].collect;
      self.store = config.store;

      return self;

    };

    /**
     * FROM USER SETUP
     */

    let process = instance.bind();

    if (process.init) {
      //console.log("         ├─── ─ ─ ─  INIT");
      process.init();
      delete components[current].init;
      delete process.init;
    }

    if (process.render) {
      //console.log("         ├─── ─ ─ ─  RENDER");
      process.render();
      delete process.render;
    }

    // TODO: properties from?
    dataIf(instance, properties);
    // replace(instance, properties);

    // CLEAN UP?
    if (components[current].script) {
      components[current].script.remove();
    }

    /**
     * END PROCESS
     */

    //console.log("         └─── ─ ─ ─\t NEXT", properties);

    // PROCESS NEXT.
    // setTimeout(collect, 0);
    collect();

  };

  /**
   * RENDER - REGISTER
   * Allow user to bind method on specific component name.
   *
   * @param config {object} - Methods collection as object.
   */

  const register = (config = {}) => {

    if (Object.keys(config).length) {
      //console.log("   ├─── REGISTER\t");
    }

    components[current] = {
      ...components[current],
      ...config
    };

  };

  /**
   * RENDER - END
   */

  const end = () => {

    console.log("\n  END ");
    console.log("   ├─── LOCAL\t\t", window.local);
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

      let style = document.createElement('style');
      style.innerHTML = minifyCSS;
      document.body.appendChild(style);

      /*
      let s = document.createElement('script');
      s.innerHTML = "console.log('tototototoototo');";
      document.body.appendChild(s);
      */

      /*
      let blob = new Blob([minifyCSS], {type: 'text/css'});
      let script = document.createElement('link');
      script.rel = 'stylesheet';
      document.body.appendChild(script);
      script.href = window.URL.createObjectURL(blob);
      */

    }

    // Reset.
    css = [];
    js = [];

    fire("betinyEnd");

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
    register: register,
    on: on,
    off: off,
    fire: fire,
    once: once
  };

  /**
   * PROCESS
   */

  window.addEventListener('load', collect);

})();
