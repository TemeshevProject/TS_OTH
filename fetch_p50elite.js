const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'P50 Elite РК МИ-028370';
const folder = ensureDir(equipmentDir(folderName));

const services = [
  'УЗИ желчного пузыря и протоков',
  'УЗИ селезенки',
  'УЗИ щитовидной железы',
  'УЗИ брюшной полости, малого таза (наличие жидкости)',
  'УЗИ забрюшинного пространства',
  'УЗИ мочевого пузыря с определением остаточной мочи',
  'УЗДГ артерий верхних конечностей',
  'УЗДГ артерий нижних конечностей',
  'УЗИ желчного пузыря с определением функций',
  'УЗДГ вен верхних конечностей',
  'УЗИ гепатобилиопанкреатической области (печень, желчный пузырь, поджелудочная железа, селезенка)',
  'УЗИ печени',
  'УЗДГ артерий верхних и нижних конечностей',
  'УЗИ молочных желёз',
  'ультразвуковая диагностика комплексная (печень, желчный пузырь, поджелудочная железа, селезенка, почек)',
  'УЗИ почек',
  'УЗДГ вен нижних конечностей',
  'УЗИ надпочечников',
  'УЗИ поджелудочной железы',
];

(async () => {
  const { id, main, complect } = await fetchRegistryData({
    regNumber: 'РК МИ (МТ)-0№028370',
    searchDigits: '028370',
    searchText: 'P50',
  });

  fs.writeFileSync(path.join(folder, 'p50elite_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'p50elite_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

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

  const url = `https://oldregister.ndda.kz/register-backend/RegisterService/getRegisterOperationalFile?registerId=${id}&lang=ru`;
  const r = await fetch(url);
  console.log('operational', r.status, r.headers.get('content-type'), r.headers.get('content-length'));
  if (r.ok) {
    const buf = Buffer.from(await r.arrayBuffer());
    const dest = '/tmp/p50elite_operational.bin';
    fs.writeFileSync(dest, buf);
    console.log('saved', dest, buf.length);
  }

  console.log('id', id);
  console.log('tradeName:', main.tradeName);
  console.log('purpose:', (main.purpose || '').slice(0, 400));
  console.log('short:', (main.shortTechnicalCharacteristicsRu || '').slice(0, 1500));
  console.log('comments:', main.comments);
  console.log('complect', Array.isArray(complect) ? complect.length : typeof complect);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});