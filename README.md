# Betiny - Web components
A light web components frameworks.
Goal is to describe components that can be re-use without dependencies.

# How

    <script src="betiny.js"></script>

# Config
Edit 'betiny.js' and updated some config parameters 

    ((config = {

        url: '../components/{name}.html',
        name: "BETINY",
        namespace: "",
        store: "GLOBAL"
        
    }) => {

# Main idea
Free to use any tags. They should be closed.

    <any-tag></any-tag> || <anytag></anytag>

Any attributes but no ID :-)

    <tag class="cssClass" exotic="value"></tag>

Any content with or without any other exotic tags

    <tag class="cssClass">
        ...XHTML
        <other> ...XHTML </other>
        ...XHTML
    </tag>

# Structure
Define your template, keep the control :-)

    <tag class="cssClass" exotic="value"></tag>
        ┬
        └─> ./path/to/your/tag.html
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

Style and script will be converted into blob url and inject into the main page.

    <style>
        .cssClass { ... }
    </style>
        │
        └─> <link href="blob:../89128ea3-6c99-436f-b51c-386a70bbc7ba" rel="stylesheet">
    
    <script>
        BETINY.register({ ... });
    </script>
        │
        └─> <script src="blob:../50a774fe-e8eb-4430-a5a2-030b9fa7b484" type="text/javascript"></script>

# tests

    /posts	100 posts
    /comments	500 comments
    /albums	100 albums
    /photos	5000 photos
    /todos	200 todos
    /users	10 users

    fetch('https://jsonplaceholder.typicode.com/todos')
    .then(response => response.json())
    .then(json => console.log(json))