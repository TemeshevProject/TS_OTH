const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'SR2000 РК МИ-030163';
const folder = ensureDir(equipmentDir(folderName));

const medicalServices = [
  'лапароскопическая радикальная абдоминальная гистерэктомия',
  'резекция мочевого пузыря',
  'радикальная простатэктомия',
  'лапароскопическая полная гистерэктомия',
  'локальное иссечение другого пораженного участка или ткани желудка',
  'биопсия лимфатической структуры',
  'другие диагностические манипуляции на лимфатических структурах',
  'лапароскопическая холецистэктомия',
  'резекция поврежденных тканей печени',
  'расширенная комбинированная гастрэктомия при злокачественных новообразованиях пищевода и желудка',
];

(async () => {
  const { main, complect } = await fetchRegistryData({
    regNumber: 'РК МИ (МТ)-0№030163',
    searchDigits: '030163',
    searchText: 'SR2000',
  });

  fs.writeFileSync(path.join(folder, 'sr2000_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'sr2000_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

  const block2Path = path.join(folder, 'block2.txt');
  if (!fs.existsSync(block2Path)) {
    const purpose = (main.purpose || '').trim();
    const servicesList = medicalServices.map((s) => `- ${s}`).join('\n');
    const block2 = `${purpose}\n\nОбеспечивает выполнение следующих медицинских услуг:\n${servicesList}`;
    fs.writeFileSync(block2Path, block2, 'utf8');
  }

  console.log('Saved to', folder);
  console.log('tradeName:', main.tradeName);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});