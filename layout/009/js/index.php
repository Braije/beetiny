<?php
  //header("Expires: ".gmstrftime("%a,%d %b %Y %H:%M:%S GMT",time()+10000));
  //header("Cache-Control:  public, must-revalidate");
  header("Content-Type: text/javascript");
  //ob_start("ob_gzhandler");
  //set_time_limit(0);


  echo "/* Braije Christophe - http://sharamiz.com */\n";

  if (isset($_GET["debug"])) {
    echo "/* MODE DEBUG ON */\n";
  }

  $files = array(
    //"./jquery.min.js",
//    "./trumbowyg.js",
//    "./plugins/allowtagsfrompaste/trumbowyg.allowtagsfrompaste.js",
//    "./plugins/base64/trumbowyg.base64.js",
//    "./plugins/noembed/trumbowyg.noembed.js",
//    "./plugins/pasteimage/trumbowyg.pasteimage.js",
//    "./plugins/upload/trumbowyg.upload.js",
//    "./plugins/cleanpaste/trumbowyg.cleanpaste.js",
//    "./plugins/table/trumbowyg.table.js",
//    "./wysiwyg.js",
    "./api.js",
    "./aria-controls.js",
  );

  $outt='';
  foreach ($files as $filename) {
    $outt.= file_get_contents($filename);
  }

  function minify_js($add) {

    $out = @file_get_contents($add);

    if(!isset($_GET["debug"])){
      $regex = array(
        '`^([\t\s]+)`ism' => '',
        '`^\/\*(.+?)\*\/`ism' => '',
        '`([\n\A;]+)\/\*(.+?)\*\/`ism' => '$1',
        '`^([\n\A\s\t]+)?//(.+?)[\n\r]`ism' => '',
        '`([\n\A;\s]+)//(.+?)[\n\r]`ism' => '$1',
        '`(^[\r\n]*|[\r\n]+)[\s\t]*[\r\n]+`ism' => '',
        '`([\t])`ism' => ' ',
        '`([\n])`ism' => '',
        '`([\t\s]+)?(,|\(|\)|;|:|=)([\t\s]+)?`ism' => '$2',
        '`;}`ism' => '}',
        '`__WEBTOOLS_DUMMY__`ism' => '://',
      );
      $out = preg_replace(array_keys($regex), $regex, $out);
    }
    else {
      return "\n\n/* ------------------ content from '$add'  -------------------*/\n\n" . $out;
    }
    return $out;
  }

  print($outt);

//while (@ob_end_flush());

?>