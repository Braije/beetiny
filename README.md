# Betiny - Web components
A lite web components frameworks without dependencies...to "POCPOC" quickly ;)

- Free to use any tags.
- Self structure organisation.
- Define yours own extention (.tpl)
- No requirements, pure Vanilla JS

# How
The script will process in queue mode any exotic tag present in your page.

    <script src="betiny.js"></script>

Then ... 

    <betiny 
        path="./components/{name}.tpl" 
        folders="core,plugins">
    </betiny>

    <topbar class="bg-blue-600 text-white">
        <h2>My video</h2>
    </topbar>
    
    <tabs position="top" align="left">
        <tab name="Tab 1"> ... </tab>
        <tab name="Tab 2"> 
            <media-video src="..."></media-video>
        </tab>
        <tab name="Tab 3"> ... </tab>
        <plugins name="stats"></plugins>
    </tabs>

    <footer></footer>

... will load and process in this order ...

    A) ./components/topbar.tpl
    B) ./components/tabs.tpl
    C) ./components/tag.tpl
    D) ./components/media/video.tpl
    E) ./components/plugins/stats.tpl


# Config
Really basic for the moment like:

- Define the path location where are store your files.
- A preset of folders already created to facilitate the search.

Then ...

    <betiny 
        path="./components/{name}.tpl" 
        folders="core,plugins">
    </betiny>

## Tags load
Free to use any tags. They should be closed and will be auto loaded/search like this:


### Basic

    <tag></tag> // ./components/tag.tpl

### Group 

    <group-tag></group-tag> // ./components/group/tag.tpl 

### Family name 

    <noexist name="toto"></noexist> // ./components/noexist/toto.tpl

## Attributes 
... TODO

- @events
- :properties
- data-if
- data-each

## Structure
Your component file should contains at least one of these tags : "template", "style" or "script".

    <tag class="cssClass" exotic="value">any content</tag>
      ┬
      └─> ./path/to/your/tag.tpl
            ┬
            ├─> <template>...</template> (optional)
            ├─> <style>...</style> (optional)
            └─> <script>...</script> (optional)

### Template
Define your template, keep the control :-)

    <template>
        <!-- Root wrapper is mandatory -->
        <div class="{class}">
            {exotic}
            <!-- Use {slot} to display the content of "<tag>" -->
            {slot}
        </div>
    </template>

- {slot} = whole content
- TODO:  {ref:name} ??

### Style
Nothing special ...

    <style>
        .cssClass { ... }
    </style>

- TODO:  path and placeholder?
    
### Script
TODO...

    <script>
    BETINY.register({ 

        // Any @click @change @keypress ... events methods.
        methods: {

            toto: () => { 
                // Source elm where @change="toto" is set. 
                this.elm;
                // All attributes from elm source
                this.attr; 
            },

            increment: (num, bool, txt) => {
                // Source elm where @click="increment(1)" is set.
                this.elm; 
                // All attributes from elm source
                this.attr; 
                // Arguments from @click="increment(1, true, 'text')
                console.log(num, bool, txt);
            }

        },
        init: () => { ... MOUNT ... 

            // From others template, you can catch this event.
            this.on("tutu", () => {
                console.log("Tutu button was click ;-)");
            })

        },
        render: () => { ... TEMPLATE ... 
        },

    });
    </script>
      

# Plugins - Storage
Storage plugins should not be used to store sensitive data :-)
This plugins used "localStorage" behind the scene.
Value are "encoding" (compress) to reduce the limitation size by entry (5mb).

## How to embed

    
    <plugins name="storage" data="xxx"></plugins>
    
## API (WIP)

    this.store(xxx).get();
    this.store(xxx).get("nested.properties");
    this.store(xxx).set("nested.properties", newValue); 
        