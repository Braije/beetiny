/**
 * Betiny components - Braije Christophe 2021
 * Welcome on my POC of custom web component manager.
 * It's a lite re-usable components based on single
 * file that can be drive by any exotic markup.
 */

((B,r,a,i,j,e) => {

  /**
   * REFERENCES
   */

  // Location of components files.
  let url = './components/{name}.tpl';

  // Tag = subfolder.
  let paths = ["core","plugins","ext"];

  // List of "official" tags, use ',' at the end! :-)
  let tags = 'a,abbr,acronym,address,applet,area,article,aside,audio,b,base,basefont,bdi,bdo,bgsound,big,blink,' +
  'blockquote,body,br,button,canvas,caption,center,cite,code,col,colgroup,content,data,datalist,dd,decorator,del,' +
  'details,dfn,dir,div,dl,dt,element,em,embed,fieldset,figcaption,figure,font,footer,form,frame,frameset,' +
  'h1,h2,h3,h4,h5,h6,head,header,hgroup,hr,html,i,iframe,img,input,ins,isindex,kbd,keygen,label,legend,li,link,' +
  'listing,main,map,mark,marquee,menu,menuitem,meta,meter,nav,nobr,noframes,noscript,object,ol,optgroup,option,' +
  'output,p,path,param,plaintext,pre,progress,q,rp,rt,ruby,s,samp,script,section,select,shadow,small,source,spacer,span,' +
  'strike,strong,style,sub,summary,sup,svg,table,tbody,td,template,textarea,tfoot,th,thead,time,title,tr,track,' +
  'tt,u,ul,var,video,wbr,xmp,';

  // Use to store reference of each component tags.
  let components = {};

  // Use to minify and compile css from components.
  let css = [];

  // Current name of tag process.
  let current = false;

  // Use as playground to construct and build the new tag container.
  let cache = document.createElement('div');

  /**
   * DOM CHANGE
   */

  let timer;
  const observer = new MutationObserver((mutations, observer) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      console.log("MutationObserver debounce");
      survey();
    }, 250);
  });

  observer.observe(document, {
    subtree: true,
    attributes: true,
    childList: true
  });

  const survey = () => {
    [].forEach.call(document.querySelectorAll("input, textarea, select"), elm => {
      if (!elm._survey) {
        elm._survey = true;
        elm.addEventListener("change", () => {
          console.log("change", elm.value);
        });
      }
    });
  }

  /**
   * @EVENTS
   * Bind and forward events
   */

  const events = (elm, attr) => {
    
    elm.removeAttribute(attr.name);

    // value('toto', 1, true);
    let params = attr.value.split('(');
    let eventName = params[0];
    let args = params.length > 1 ? params[1].split(')')[0].split(',').map(e => {
      let f = e.trim();
      if (String(f).toLowerCase() === 'true') {
        f = true;
      }
      else if (String(f).toLowerCase() === 'false') {
        f = false;
      }
      else if(!isNaN(f) && !isNaN(parseFloat(f))) {
        f = Number(f);
      }
      else if (f.startsWith("'")) {
        f = f.slice(1,-1);
      }

      return f;
    }) : [];

    if (attr.name === "@click") {
      elm.addEventListener("click", () => {
        fire(eventName, {
          elm: elm,
          params: args
        });
      })
    }

  }

  /**
   * ATTRIBUTES EVENTS AND PROPERTIES
   * Manage exotic attributes on elm.
   * - @click
   * - :properties
   */

  const attributes = elm => {

    [].forEach.call(elm.attributes, attr => {

      // Events.
      if (attr.name.startsWith("@")) {
        events(elm, attr);
        console.log(attr);
      }

      // Properties.
      if (attr.name.startsWith(":")) {
        console.log(attr);
      }

    });

  };

  /**
   * INITIALIZE
   * Update config based on <betiny> attributes.
   */

  const intitialize = elm => {

    // User define another location of components folder.
    url = elm.getAttribute('path') || url;

    // Preset of folders.
    let folders = elm.getAttribute('folders');
    paths = folders ? folders.split(',') : paths;

    // Slot mimic :-)
    [].forEach.call(elm.querySelectorAll('*'), child => {
      elm.before(child);
    });

    // Remove <betiny>
    elm.remove();

    // Process next.
    collect();

  };

  /**
   * RENDER - COLLECT
   * Collect the first exotic tag and forward to the process method.
   */

  const collect = () => {
    let found = false;
    let collection = document.querySelectorAll('body *');

    // For to be cancel at any time.
    for(let i = 0; i < collection.length; i++) {
      let obj = collection[i];

      // Normal tag but with exotic attributes.
      attributes(obj);

      // Exotic tag found.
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
   * - Append style to body.
   * - Append js to body.
   * - Cache template reference as STRING.
   * - On success, forward to RENDER method.
   * - On error, forward to SKIP method.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param path {string}
   */

  const extract = (elm, path) => {

    current = elm.tagName.toLowerCase();
    j = current + "-" + elm.getAttribute('name');
    e = components[current] || components[j];

    // Exception <betiny>
    if (current === "betiny") {
      return intitialize(elm);
    }

    // Already process <tag>
    if (components[current]) {
      return render(elm, components[current]);
    }

    // Already process <tag-name>
    else if (components[j]) {
      current = j;
      return render(elm, components[j]);
    }

    let filePath = path || url.replace("{name}", current.split('-').join('/'))
    let subPath = url.replace("{name}", current + "/" + elm.getAttribute('name'));

    // Preset of folders?
    if (paths.indexOf(current) > -1) {
      filePath = subPath;
      current = j;
    }

    if (path) {
      current = j;
    }

    // Get component file definition.
    fetch(filePath).then(response => {

      // Not found.
      if (!response.ok) {

        // Maybe subPath?
        if (!path && (elm.getAttribute('name') || current.indexOf('-') > -1) ) {
          return extract(elm, subPath);
        }

        return skip(elm, 'File "' + current + '" not found');
      }

      // Process.
      response.text().then(body => {

        cache.innerHTML = body;

        let template = cache.querySelector('template');
        let style = cache.querySelector('style');
        let code = cache.querySelector('script');

        // Store style to inject later in the page in one step.
        if (style) {
          css.push(style.innerHTML);
        }

        // ...
        components[current] = {
          template: (template) ? template.innerHTML : ''
        };

        // Register method from user then render.
        if (code) {
          let script = document.createElement('script');
          script.type = 'text/javascript';
          script.innerHTML = code.innerHTML;
          document.body.appendChild(script);
          components[current].script = script;
        }

        render(elm, components[current]);

      }).catch(e => skip(elm, e))

    }).catch(e => skip(elm, e));

  };

  /**
   * RENDER - SKIP
   * Simply remove the source TAG from the DOM, drop a message and continue.
   *
   * @param elm {object} - Tag source element as DOM.
   * @param msg {string} - Error message.
   */

  const skip = (elm, msg) => {

    if (msg) {
      console.log(msg);
    }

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
    let instance = cache.querySelector('*') || document.createElement("div");

    // Move it after the original component tag.
    elm.after(instance);

    // Remove the original from the process.
    elm.remove();

    /**
     * INIT AND RENDER
     */

    instance.bind = () => {

      let self = this;
      let cfg = components[current];

      // From betiny to instance
      for (var m in B) {
        self[m] = B[m];
      }

      // From custom method user to instance.
      Object.keys(cfg).map(m => {
        self[m] = cfg[m];
      });

      self.elm = instance;
      self.attr = properties;

      return self;
    };

    /**
     * FROM USER SETUP
     */

    let process = instance.bind();

    // Trigger only 1 time
    if (process.init) {
      process.init();
      delete components[current].init;
      delete process.init;
    }

    if (process.render) {
      process.render();
      delete process.render;
    }

    // TODO: properties from?
    dataIf(instance, properties);
    // replace(instance, properties);

    // Remove script from the page.
    if (components[current].script) {
      components[current].script.remove();
    }

    /**
     * END PROCESS
     */

    collect();

  };

  /**
   * RENDER - REGISTER
   * Allow user to bind method on specific component name.
   *
   * @param config {object} - Methods collection as object.
   */

  const register = (config = {}) => {
    components[current] = {
      ...components[current],
      ...config
    };
  };

  /**
   * RENDER - END
   */

  const end = () => {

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

    }

    // Reset.
    css = [];

    survey();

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
      // {code:object}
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

  B = {
    extend: A => {
      B = {...B,...A};
    }
  };

  B.extend({
    collect: collect,
    register: register,
    on: on,
    off: off,
    fire: fire,
    once: once
  });

  // Expose.
  window.BETINY = B;

  // Run.
  window.addEventListener('load', collect);

})();
