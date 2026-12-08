const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'OXYVITAL-29 РК МИ-031781';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'oxyvital_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start OXYVITAL-29 build');
  require(path.join(folder, 'build_oxyvital_components.js'));

  assertFiles('OXYVITAL-29', [
    path.join(PROJECT_ROOT, 'fill_oxyvital_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'oxyvital_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.OXYVITAL_FOLDER = folder;
  process.env.OXYVITAL_TEMPLATE = template;
  process.env.OXYVITAL_OUTPUT = output;
  process.env.OXYVITAL_COMPONENTS = componentsFile;
  process.env.OXYVITAL_BLOCK2_FILE = block2File;
  process.env.OXYVITAL_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.OXYVITAL_TRADE_NAME =
    'Система генерации кислорода PSA OXYVITAL, модификации OXYVITAL-29';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_oxyvital_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );

  console.log('\nDone:', output);
} catch (err) {
  console.error('\nERROR:\n' + (err.message || err));
  process.exit(1);
}