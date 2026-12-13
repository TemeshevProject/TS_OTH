const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'PerfoX 3000A РК МИ-026055';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'perfox3000a_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start PerfoX 3000A build');
  require(path.join(folder, 'build_perfox_3000a_components.js'));

  assertFiles('PerfoX 3000A', [
    path.join(PROJECT_ROOT, 'fill_perfox_3000a_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'perfox3000a_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.PERFOX3000A_FOLDER = folder;
  process.env.PERFOX3000A_TEMPLATE = template;
  process.env.PERFOX3000A_OUTPUT = output;
  process.env.PERFOX3000A_COMPONENTS = componentsFile;
  process.env.PERFOX3000A_BLOCK2_FILE = block2File;
  process.env.PERFOX3000A_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.PERFOX3000A_TRADE_NAME =
    'Система цифровой рентгенографии PerfoX в варианте исполнения PerfoX 3000А в комплекте с принадлежностями';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_perfox_3000a_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );

  console.log('\nDone:', output);
} catch (err) {
  console.error('\nERROR:\n' + (err.message || err));
  process.exit(1);
}
