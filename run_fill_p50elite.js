const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'P50 Elite РК МИ-028370';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'p50elite_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start P50 Elite build');
  require(path.join(folder, 'build_p50elite_components.js'));

  assertFiles('P50 Elite', [
    path.join(PROJECT_ROOT, 'fill_p50elite_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'p50elite_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.P50ELITE_FOLDER = folder;
  process.env.P50ELITE_TEMPLATE = template;
  process.env.P50ELITE_OUTPUT = output;
  process.env.P50ELITE_COMPONENTS = componentsFile;
  process.env.P50ELITE_BLOCK2_FILE = block2File;
  process.env.P50ELITE_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.P50ELITE_TRADE_NAME =
    'Цифровая цветная допплеровская ультразвуковая система, модель P50Elite';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_p50elite_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );

  console.log('\nDone:', output);
} catch (err) {
  console.error('\nERROR:\n' + (err.message || err));
  process.exit(1);
}
