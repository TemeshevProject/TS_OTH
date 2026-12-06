const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'MATACHANA S1010 РК-МТ-013856';
const folder = ensureDir(equipmentDir(folderName));

(async () => {
  const { main, complect } = await fetchRegistryData({
    regNumber: 'РК-МТ-7№013856',
    searchDigits: '013856',
    searchText: 'MATACHANA',
  });

  fs.writeFileSync(path.join(folder, 'matachana_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'matachana_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

  const block2Path = path.join(folder, 'block2.txt');
  if (!fs.existsSync(block2Path)) {
    const purpose = (main.purpose || '').trim();
    const block2 = `${purpose}\n\nОбеспечивает выполнение следующих медицинских услуг:\n- стерилизация водяным насыщенным паром медицинских изделий.`;
    fs.writeFileSync(block2Path, block2, 'utf8');
  }

  console.log('Saved to', folder);
  console.log('tradeName:', main.tradeName);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});