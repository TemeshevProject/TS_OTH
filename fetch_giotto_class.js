const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'GIOTTO CLASS 40000 РК МИ-029585';
const folder = ensureDir(equipmentDir(folderName));

const services = [
  'маммография (4 снимка)',
  'стереотаксическая маммография',
];

(async () => {
  const { id, main, complect } = await fetchRegistryData({
    regNumber: 'РК МИ (МТ)-0№029585',
    searchDigits: '029585',
    searchText: 'GIOTTO CLASS',
  });

  fs.writeFileSync(path.join(folder, 'giotto_class_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'giotto_class_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

  const block2Path = path.join(folder, 'block2.txt');
  if (!fs.existsSync(block2Path)) {
    const purpose = (main.purpose || '').trim();
    const lines = services.map((s) => `- ${s}`).join('\n');
    fs.writeFileSync(
      block2Path,
      `${purpose}\n\nОбеспечивает выполнение следующих медицинских услуг:\n${lines}\n`,
      'utf8'
    );
  }

  console.log('id', id);
  console.log('tradeName:', main.tradeName);
  console.log('complect', Array.isArray(complect) ? complect.length : typeof complect);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});