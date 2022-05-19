# Betiny - Web components
A light web components frameworks.
Goal is to describe components that can be re-use without dependencies.

# How

    <script src="betiny.js"></script>

# Config
Freedoom :-)
- Define your path location of your own components.
- {name} is the placholder replacement for each exotic tag name discover into your page.
- Define yours own extention (.tpl)
- folders define the preset of validate subfolder checking (ok j'dois encore trouver comment l'expliquer car madame me demande de venir me coucher)


    <betiny 
        path="./components/{name}.tpl"
        folders="core,plugins"
    ></betiny>

# Main idea
Free to use any tags. They should be closed and will be auto loaded like this:

    <any-tag></any-tag> -> /components/any/tag.tpl
    <anytag></anytag> -> /components/anytag.tpl
    <noexisting name="toto"></noexisting> -> /components/noexisting/toto.tpl
    <existing name="toto"></existing> -> /components/existing.tpl    

Any attributes 

    <tag id="myID-{sid}" class="cssClass" exotic="value"></tag>

Any content with or without any other exotic tags

    <tag class="cssClass">
        ...XHTML
        <other> ...XHTML </other>
        ...XHTML
    </tag>

# Structure
Define your template, keep the control :-)

    <tag class="cssClass" exotic="value">any content</tag>
        ┬
        └─> ./path/to/your/tag.tpl
            ┬
            ├─> <template>...</template> (mandatory)
            ├─> <style>...</style> (optional)
            └─> <script>...</script> (optional)

        <template>
            <!-- Root wrapper is mandatory -->
            <div class="{class}">
              {exotic}
              <!-- Use {slot} to display the content of "<tag>" -->
              {slot}
            </div>
        </template>
    
        <style>
            .cssClass { ... }
        </style>
    
        <script>
            BETINY.register({ ... });
        </script>

# Plugins - Storage
Storage plugins should not be used to store sensitive data :-)
This plugins used "localStorage" behind the scene.
Value are "encoding" (compress) to reduce the limitation size by entry (5mb).

## How to embed

    // Basic. -> /components/storage.tpl
    <storage store="xxx"></storage>
    
    // Folder preset -> /components/plugins/storage.tpl
    <plugins name="storage" store="xxx"></plugins>

    // Folder discover -> -> /components/any/storage.tpl
    <any name="storage" store="xxx"></any>
    
## API (WIP)

    // xxx = store attribute :-)

    // TODO: store auto
    this.store(xxx); 

    // Return the whole xxx object.
    this.store(xxx).get();

    // Return the nested.properties value or undifined.
    this.store(xxx).get("nested.properties");
    
    // Overwrite xxx object by [ANY] value.
    this.store(xxx).set([ANY]);

    // TODO? Update xxx object based on nested.properties?
    this.store(xxx).set("nested.properties", newValue); 
        