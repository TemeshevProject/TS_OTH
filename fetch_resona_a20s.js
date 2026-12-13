const fs = require('fs');
const path = require('path');
const { fetchRegistryData } = require('./lib/ndda');
const { equipmentDir, ensureDir } = require('./lib/paths');

const folderName = 'Resona A20S РК МИ-030457';
const folder = ensureDir(equipmentDir(folderName));

const services = [
  'Эхокардиография',
  'УЗИ плевры и плевральной полости',
  'УЗДГ артерий верхних и нижних конечностей',
  'УЗИ желчного пузыря и протоков',
  'УЗИ печени',
  'УЗИ почек',
  'УЗДГ артерий верхних конечностей',
  'УЗИ легких',
  'УЗИ мягких тканей',
  'УЗИ гепатобилиопанкреатической области (печень, желчный пузырь, поджелудочная железа, селезенка)',
  'УЗДГ сосудов печени',
  'УЗИ забрюшинного пространства',
  'УЗДГ сосудов селезенки',
  'УЗДГ вен нижних конечностей',
];

(async () => {
  const { id, main, complect } = await fetchRegistryData({
    regNumber: 'РК МИ (МТ)-0№030457',
    searchDigits: '030457',
    searchText: 'Resona A20',
  });

  fs.writeFileSync(path.join(folder, 'resona_a20s_main.json'), JSON.stringify(main, null, 2), 'utf8');
  fs.writeFileSync(path.join(folder, 'resona_a20s_complect.json'), JSON.stringify(complect, null, 2), 'utf8');

  const block2Path = path.join(folder, 'block2.txt');
  if (!fs.existsSync(block2Path)) {
    const lines = services.map((s) => `- ${s}`).join('\n');
    fs.writeFileSync(
      block2Path,
      `${(main.purpose || '').trim()}\n\nОбеспечивает выполнение следующих медицинских услуг:\n${lines}\n`,
      'utf8'
    );
  }

  const url = `https://oldregister.ndda.kz/register-backend/RegisterService/getRegisterOperationalFile?registerId=${id}&lang=ru`;
  const r = await fetch(url);
  console.log('operational', r.status, r.headers.get('content-type'));
  if (r.ok) {
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync('/tmp/resona_op.bin', buf);
    console.log('saved /tmp/resona_op.bin', buf.length);
  }

  console.log('id', id);
  console.log('tradeName:', main.tradeName);
  console.log('purpose:', (main.purpose || '').slice(0, 500));
  console.log('short:', (main.shortTechnicalCharacteristicsRu || '').slice(0, 2000));
  console.log('comments:', main.comments);
  const items = Array.isArray(complect) ? complect : [];
  console.log('complect', items.length);
  for (const it of items) {
    const name = (it.productName || '').trim();
    if (/A20S|Smart 3D|iClear|iWorks|iNeedle|V-Mapping|iTouch|UMA|LTI|USAT|STQ|STE|iScape|RIMT|LM18|SC7-1|SV10-2|SPM6/i.test(name)) {
      console.log('-', name);
    }
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});