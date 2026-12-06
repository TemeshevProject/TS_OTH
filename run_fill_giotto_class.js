const path = require('path');
const { execFileSync } = require('child_process');
const { PROJECT_ROOT, TEMPLATE_FILE, equipmentDir, assertFiles } = require('./lib/paths');

const folderName = 'GIOTTO CLASS 40000 РК МИ-029585';
const folder = equipmentDir(folderName);
const template = TEMPLATE_FILE;
const componentsFile = path.join(folder, 'giotto_class_components.json');
const block2File = path.join(folder, 'block2.txt');
const output = path.join(folder, `ТС ${folderName}.doc`);

try {
  console.log('Start GIOTTO CLASS 40000 build');
  require(path.join(folder, 'build_giotto_class_components.js'));

  assertFiles('GIOTTO CLASS 40000', [
    path.join(PROJECT_ROOT, 'fill_giotto_class_word.ps1'),
    path.join(PROJECT_ROOT, 'fill_ts_helpers.ps1'),
    path.join(folder, 'giotto_class_main.json'),
    componentsFile,
    block2File,
    path.join(folder, 'section4.txt'),
    template,
  ]);

  process.env.GIOTTO_CLASS_FOLDER = folder;
  process.env.GIOTTO_CLASS_TEMPLATE = template;
  process.env.GIOTTO_CLASS_OUTPUT = output;
  process.env.GIOTTO_CLASS_COMPONENTS = componentsFile;
  process.env.GIOTTO_CLASS_BLOCK2_FILE = block2File;
  process.env.GIOTTO_CLASS_SECTION4_FILE = path.join(folder, 'section4.txt');
  process.env.GIOTTO_CLASS_TRADE_NAME =
    'Цифровой рентгеновский маммографический аппарат GIOTTO CLASS серии GIOTTO CLASS 40000 в комплекте с принадлежностями';
  process.env.TS_BLOCK4_MATCH = 'Требования условиям эксплуатации';

  execFileSync(
    'powershell',
    ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(PROJECT_ROOT, 'fill_giotto_class_word.ps1')],
    { stdio: 'inherit', env: process.env }
  );

  console.log('\nDone:', output);
} catch (err) {
  console.error('\nERROR:\n' + (err.message || err));
  process.exit(1);
}
