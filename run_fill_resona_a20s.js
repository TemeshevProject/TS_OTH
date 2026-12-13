const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'Resona A20S РК МИ-030457';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'resona_a20s_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start Resona A20S build');
  require(path.join(folder, 'build_resona_a20s_components.js'));

  assertFiles('Resona A20S', [
    path.join(PROJECT_ROOT, 'fill_resona_a20s_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'resona_a20s_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.RESONA_A20S_FOLDER = folder;
  process.env.RESONA_A20S_TEMPLATE = template;
  process.env.RESONA_A20S_OUTPUT = output;
  process.env.RESONA_A20S_COMPONENTS = componentsFile;
  process.env.RESONA_A20S_BLOCK2_FILE = block2File;
  process.env.RESONA_A20S_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.RESONA_A20S_TRADE_NAME =
    'Ультразвуковая диагностическая система Resona A20 в варианте исполнения Resona A20S в комплекте с принадлежностями';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_resona_a20s_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );
} catch (err) {
  console.error(err.message || err);
  process.exit(1);
}
