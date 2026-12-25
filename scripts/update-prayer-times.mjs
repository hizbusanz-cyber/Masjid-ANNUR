import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(root, 'data');
const year = Number(process.argv[2]);
const months = process.argv.slice(3).map(Number);
const cityId = '1618';
const source = 'https://api.myquran.com/v2/sholat/jadwal';

if (!Number.isInteger(year) || year < 2000 || year > 2100) {
  console.error('Pakai: node scripts/update-prayer-times.mjs <tahun> [bulan ...]');
  process.exit(2);
}

if (months.some((month) => !Number.isInteger(month) || month < 1 || month > 12)) {
  console.error('Bulan harus berupa angka 1 sampai 12.');
  process.exit(2);
}

const selectedMonths = months.length ? [...new Set(months)] : Array.from({ length: 12 }, (_, index) => index + 1);
const outputPath = path.join(outputDir, `prayer-times-${year}.json`);
let schedule = {};

try {
  const previous = JSON.parse(await readFile(outputPath, 'utf8'));
  if (previous.year === year && previous.schedule && typeof previous.schedule === 'object') {
    schedule = previous.schedule;
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

for (const month of selectedMonths) {
  const url = `${source}/${cityId}/${year}/${month}`;
  const response = await fetch(url, { headers: { accept: 'application/json' } });
  if (!response.ok) throw new Error(`Jadwal ${year}-${String(month).padStart(2, '0')} gagal: HTTP ${response.status}`);

  const result = await response.json();
  const rows = result?.status === true ? result?.data?.jadwal : null;
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error(`Respons jadwal ${year}-${String(month).padStart(2, '0')} tidak berisi data.`);
  }

  for (const row of rows) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(row.date) || !row.subuh || !row.dzuhur || !row.ashar || !row.maghrib || !row.isya) {
      throw new Error(`Baris jadwal tidak lengkap: ${JSON.stringify(row)}`);
    }
    schedule[row.date] = {
      subuh: row.subuh,
      dzuhur: row.dzuhur,
      ashar: row.ashar,
      maghrib: row.maghrib,
      isya: row.isya
    };
  }
}

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, `${JSON.stringify({
  year,
  cityId,
  location: 'KAB. PACITAN',
  source,
  retrievedAt: new Date().toISOString(),
  schedule
}, null, 2)}\n`, 'utf8');
console.log(`Tersimpan ${Object.keys(schedule).length} tanggal ke ${path.relative(root, outputPath)}.`);
