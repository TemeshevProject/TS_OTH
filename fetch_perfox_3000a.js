const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'PerfoX 3000A РК МИ-026055';
const folder = ensureDir(equipmentDir(folderName));

const services = [
  'рентгенография органов грудной клетки (2 проекции)',
  'рентгенография ребер',
  'рентгенография шейного отдела позвоночника',
  'рентгенография грудного отдела позвоночника',
  'рентгенография пояснично-крестцового отдела позвоночника',
  'обзорная рентгенография органов брюшной полости',
  'рентгенография костей таза и тазобедренных суставов',
  'рентгенография плечевого сустава',
  'рентгенография коленного сустава (2 проекции)',
  'рентгенография голеностопного сустава (2 проекции)',
  'рентгенография кисти',
  'рентгенография стопы',
];

(async () => {
  const { main, complect } = await fetchRegistryData({
    regNumber: 'РК МИ (МТ)-0№026055',
    searchDigits: '026055',
    searchText: 'PerfoX',
  });

  fs.writeFileSync(path.join(folder, 'perfox3000a_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'perfox3000a_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

  const block2Path = path.join(folder, 'block2.txt');
  if (!fs.existsSync(block2Path)) {
    const lines = services.map((s) => `- ${s}`).join('\n');
    fs.writeFileSync(
      block2Path,
      `${(main.purpose || '').trim()}\n\nОбеспечивает выполнение следующих медицинских услуг:\n${lines}\n`,
      'utf8'
    );
  }

  console.log('Saved to', folder);
  console.log('tradeName:', main.tradeName);
  console.log('id', main.id);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});