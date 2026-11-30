const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'SR2000 РК МИ-030163';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'sr2000_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start SR2000 build');
  require(path.join(folder, 'build_sr2000_components.js'));

  assertFiles('SR2000', [
    path.join(PROJECT_ROOT, 'fill_sr2000_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'sr2000_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.SR2000_FOLDER = folder;
  process.env.SR2000_TEMPLATE = template;
  process.env.SR2000_OUTPUT = output;
  process.env.SR2000_COMPONENTS = componentsFile;
  process.env.SR2000_BLOCK2_FILE = block2File;
  process.env.SR2000_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.SR2000_TRADE_NAME =
    'Хирургическая система SR2000 (Система управления эндоскопическими приборами с инструментами и аксессуарами)';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_sr2000_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );

  console.log('\nDone:', output);
} catch (err) {
  console.error('\nERROR:\n' + (err.message || err));
  process.exit(1);
}