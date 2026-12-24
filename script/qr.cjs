// Run only after changing static/cabinet.vcf. Uses the encoder from qrcode-terminal.
const fs = require('node:fs');
const path = require('node:path');
const QRCode = require((process.argv[2] || 'qrcode-terminal') + '/vendor/QRCode');
const root = path.join(__dirname, '..');
const card = fs.readFileSync(path.join(root, 'static/cabinet.vcf'), 'utf8').replace(/\r?\n/g, '\r\n');
// QR8bitByte accepts one byte per character. Level M = 0.
const code = new QRCode(-1, 0);
code.addData(Buffer.from(card, 'utf8').toString('latin1'));
code.make();

const size = code.getModuleCount() + 8;
const rows = code.modules.map((row, y) => {
  let line = '';
  for (let x = 0; x < row.length; x++) {
    if (!row[x]) continue;
    const start = x;
    while (row[x + 1]) x++;
    line += `M${start + 4} ${y + 4}h${x - start + 1}v1H${start + 4}z`;
  }
  return line;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">
  <rect width="100%" height="100%" fill="white"/>
  <path fill="#392e29" d="${rows.join('\n')}"/>
</svg>\n`;
fs.writeFileSync(path.join(root, 'image/contact.svg'), svg);
