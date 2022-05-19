# Betiny - Web components
A light web components frameworks.
Goal is to describe components that can be re-use without dependencies.

# How

    <script src="betiny.js"></script>

# Config
TODO
- setup the path location of components?
- specify namespace?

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

