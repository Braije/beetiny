<?php
header("Cache-Control:  public, max-age=600");
header("Content-type: text/css", true);

  //ob_start("ob_gzhandler");
  //set_time_limit(0);

  echo "/* Braije Christophe - http://sharamiz.com */\n";

  if (isset($_GET["debug"])) {
    echo "/* MODE DEBUG ON */\n";
  }

  $files = array(
    "./normalize.css",
    "./base.css",
    "./utils.css",
    "./grids.css",
    "./form.css",
  );

  $outt='';
  foreach ($files as $filename) {
    $outt.= @file_get_contents($filename);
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
        '`([\t\s]+)?(,|\)|;|:|{|}|=)([\t\s]+)?`ism' => '$2',
        '`;}`ism' => '}',
        '`__WEBTOOLS_DUMMY__`ism' => '://',
      );
      $out = preg_replace(array_keys($regex), $regex, $out);
    }
    return "\n /* -------- $add ----------- */ \n $out";
  }

  print($outt);