const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'OXYVITAL-29 РК МИ-031781';
const folder = ensureDir(equipmentDir(folderName));

const medicalService =
  'обеспечение медицинским кислородом пациентов при проведении кардиохирургических вмешательств, экстракорпоральной мембранной оксигенации, искусственной вентиляции легких, респираторной поддержки, интенсивной терапии и иных видов специализированной и высокотехнологичной медицинской помощи';

(async () => {
  const { main, complect } = await fetchRegistryData({
    regNumber: 'РК МИ (МТ)-0№031781',
    searchDigits: '031781',
    searchText: 'OXYVITAL',
  });

  fs.writeFileSync(path.join(folder, 'oxyvital_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'oxyvital_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

  const block2Path = path.join(folder, 'block2.txt');
  if (!fs.existsSync(block2Path)) {
    const purpose = (main.purpose || '').trim();
    const block2 = `${purpose}\n\nОбеспечивает выполнение следующих медицинских услуг:\n- ${medicalService}.`;
    fs.writeFileSync(block2Path, block2, 'utf8');
  }

  console.log('Saved to', folder);
  console.log('tradeName:', main.tradeName);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});