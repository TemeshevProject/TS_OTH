const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'MATACHANA S1010 РК-МТ-013856';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'matachana_s1010_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start MATACHANA S1010 E-2 build');
  require(path.join(folder, 'build_matachana_s1010_components.js'));

  assertFiles('MATACHANA S1010', [
    path.join(PROJECT_ROOT, 'fill_matachana_s1010_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'matachana_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.MATACHANA_FOLDER = folder;
  process.env.MATACHANA_TEMPLATE = template;
  process.env.MATACHANA_OUTPUT = output;
  process.env.MATACHANA_COMPONENTS = componentsFile;
  process.env.MATACHANA_BLOCK2_FILE = block2File;
  process.env.MATACHANA_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.MATACHANA_TRADE_NAME =
    'Паровой стерилизатор MATACHANA серии S1000, Вариант исполнения S1010 E-2';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_matachana_s1010_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );

  console.log('\nDone:', output);
} catch (err) {
  console.error('\nERROR:\n' + (err.message || err));
  process.exit(1);
}