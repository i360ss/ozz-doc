<?php
/**
 * Build the Ozz documentation search index.
 *
 * Usage: php tools/build-docs-search.php
 */

$docsRoot = dirname(__DIR__).'/public_html/docs';
$sets = [
  'framework' => 'Framework',
  'cms' => 'CMS',
];

$index = [];

foreach ($sets as $dir => $setLabel) {
  $files = glob($docsRoot.'/'.$dir.'/*.html') ?: [];
  sort($files);

  foreach ($files as $file) {
    $html = file_get_contents($file);
    if ($html === false) {
      fwrite(STDERR, "Unable to read {$file}\n");
      continue;
    }

    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    $dom->loadHTML('<?xml encoding="utf-8" ?>'.$html);
    libxml_clear_errors();

    $xpath = new DOMXPath($dom);
    $template = $xpath->query('//template[@id="page-content"]')->item(0);
    if (!$template) {
      fwrite(STDERR, "No page-content template in {$file}\n");
      continue;
    }

    $body = $dom->getElementsByTagName('body')->item(0);
    $id = $body ? $body->getAttribute('data-page') : $dir.'/'.basename($file, '.html');

    $h1 = $xpath->query('.//h1', $template)->item(0);
    $title = $h1 ? trim($h1->textContent) : ucwords(str_replace('-', ' ', basename($file, '.html')));

    $lead = $xpath->query('.//*[contains(concat(" ", normalize-space(@class), " "), " page-lead ")]', $template)->item(0);
    $description = $lead ? trim($lead->textContent) : '';

    $text = $template->textContent;
    $text = html_entity_decode($text, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $text = preg_replace('/\s+/u', ' ', $text);
    $text = trim($text);

    if (function_exists('mb_substr')) {
      $text = mb_substr($text, 0, 12000, 'UTF-8');
    } else {
      $text = substr($text, 0, 12000);
    }

    $index[] = [
      'id' => $id,
      'title' => $title,
      'set' => $setLabel,
      'path' => $dir.'/'.basename($file),
      'desc' => $description,
      'text' => $text,
    ];
  }
}

$index[] = [
  'id' => 'index',
  'title' => 'Ozz Documentation',
  'set' => 'Docs',
  'path' => 'index.html',
  'desc' => 'Guides for the Ozz PHP micro framework and its built-in CMS.',
  'text' => 'Ozz Documentation Framework CMS PHP micro framework built-in CMS guides installation routing views forms authentication migrations.',
];

$json = json_encode($index, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
if ($json === false) {
  fwrite(STDERR, "Unable to encode search index: ".json_last_error_msg()."\n");
  exit(1);
}

$target = $docsRoot.'/search.json';
if (file_put_contents($target, $json."\n") === false) {
  fwrite(STDERR, "Unable to write {$target}\n");
  exit(1);
}

echo 'Wrote '.count($index)." entries to {$target}\n";
