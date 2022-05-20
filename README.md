# Betiny - Web components
A light web components frameworks.

- No gaz factory, pure vanilla js
- No dependencies.
- Funny challenge

# How
Simply add the script to your page :-)

    <script src="betiny.js"></script>

# Config
The &lt;betiny> tag is optional. Attributes are used to setup different value.

    <betiny path="./components/{name}.tpl" folders="core,plugins"></betiny>

| Attributes   | Description                                                                                                                                                                                         | Default |
|--------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| path    | - Define the path location of your component files. <br/> - {name} is the placholder string replacement for each exotic tag name discover into your page. <br/> - Define yours own extention (.tpl) | ./components/{name}.tpl
| folders | Define list of folders name to let you retrieve any component file by name attribute.                                                                                                               | core, plugins

## Structure and files organisation
You're free to use any folders structure but ...

- no max 2 deeps path (not really need more)
- files name and folders name should be unique in same folder.
- ... heuu that's all ;-)

Then based on this folder structure ...

    /components
        ├── /toto
        │     └── custom.tpl
        └── /any
              └── another.tpl
    index.html <-- betiny.js

... and this tag markup

    // index.html
    <betiny folders="toto, tutu" path="./components/{name}.tpl" ...>
    
    // This will be directly load from ./components/toto/custom.tpl
    // "toto" was register as valid folders.    
    <toto name="custom"></toto>

    // The system will try to load ./components/any.tpl and 
    // drop a failed network request because "any.tpl" files doesn't exist
    <any name="another"></any>

# Main idea
Free to use any tags. They should be closed and will be auto loaded like this:

    <any-tag></any-tag> -> [PATH]/any/tag.tpl
    <anytag></anytag> -> [PATH]/anytag.tpl
    <noexisting name="toto"></noexisting> -> [PATH]/noexisting/toto.tpl
    <existing name="toto"></existing> -> [PATH]/existing.tpl    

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
        