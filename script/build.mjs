// Assemble the section files in place. The result also works over file://.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const index = new URL('index.html', root);
const html = readFileSync(index, 'utf8').replace(/\r\n/g, '\n');
// A local file cannot reliably download a second file through an <a download>.
const card = readFileSync(new URL('static/cabinet.vcf', root), 'utf8').replace(/\r?\n/g, '\r\n');
const contact = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(card);
// Only the stand-alone files in pages/ should be excluded from search.
const fragmentHeader = '<meta name="robots" content="noindex">';
const include = /^([ \t]*)<!-- include: (pages\/[\w-]+\.html) -->[\s\S]*?<!-- endinclude -->/gm;
const result = html.replace(include, (_, indent, path) => {
  const source = readFileSync(new URL(path, root), 'utf8').trim();
  if (!source.startsWith(fragmentHeader)) throw new Error('En-tête noindex manquant dans ' + path);
  const section = source.slice(fragmentHeader.length).trim()
    .replace('href="static/cabinet.vcf"', 'href="' + contact + '"');
  const lines = section.split(/\r?\n/).map(line => line && indent + line);
  return [
    indent + '<!-- include: ' + path + ' -->',
    ...lines,
    indent + '<!-- endinclude -->'
  ].join('\n');
});

if (process.argv.includes('--check')) {
  if (result !== html) {
    console.error('Les sections ont changé. Exécutez node script/build.mjs.');
    process.exitCode = 1;
  }
} else {
  writeFileSync(index, result);
}
