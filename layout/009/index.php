<!doctype html>
<html class="" lang="en">
<head>
    <meta charset="utf-8">
    <meta name="description" content="Sharamiz designs applications, interfaces and websites based on researchs, observation and best practices.">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="generator" content="Braije Christophe" />
    <title>Sharamiz - Thinking different | Editor | Braije Christophe</title>
    <link rel="stylesheet" href="./css/index.php">
    <link rel="stylesheet" href="./css/editor.css">
</head>
<body class="">

<!-- MAIN LAYOUT -->
<form>
    <textarea name="layout">
        <?php include('./data.json'); ?>
    </textarea>
</form>

<div class="row intro">

    <div class="col-4">
        <div class="editor-intro" id="content-editor">
            <h1>Edit <b>content</b></h1>
            <p>
                Click on any block to start editing.
            </p>
        </div>
        &nbsp;
    </div>
    <div class="col-4">
        <div class="v-align" id="table-layout">

        </div>
    </div>
    <div class="col-4">
        <div class="editor-intro" id="layout-editor">
            <h1>Config <b>page</b></h1>
            <ul class="reset">
                <li>
                    <a href="./modules/properties/">Summary</a>
                </li>
                <li>
                    <a href="./modules/languages/">Languages</a>
                </li>
                <li>
                    <a href="./modules/layout/">Layout</a>
                </li>
                <li>
                    <a href="./modules/attachments/">Attachments</a>
                </li>
            </ul>
        </div>
        &nbsp;
    </div>
</div>

<div id="footer">
    <a href="https://www.sharamiz.com" target="Sharamiz">Sharamiz.com</a>
    Status: <b>Draft</b>
    -
    <span>/path/to/my/document</span>
</div>

<iframe name="loader" src="about:blank" scrolling="no"></iframe>

<script src="./js/index.php"></script>
<script src="./js/editor.js"></script>

</body>
</html>
