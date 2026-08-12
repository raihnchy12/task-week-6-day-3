// Soal nomor 1
const hariPiket = ["Sabtu", "Ahad", "Senin", "Selasa", "Rabu", "Kamis", "jum'at"]
for (let i = 1; i < hariPiket.length; i++) {
console.log(`Piket hari ke-${i}: ${hariPiket[i]}`);
}


// Soal nomor 2
let totalTabungan = 0 ;
const tabungan = [5000, 3000, 0, 7000, 2000, 10000];
for (let i = 0; i < tabungan.length; i++) {
    totalTabungan += tabungan[i]

    if (tabungan[i] === 0) {
    console.log(`Hari ke- ${i + 1} santri tidak menabung`);
}
}

let tabunganRataRata = totalTabungan / tabungan.length 

console.log(`Total tabungan santri selama 6 hari senilai: Rp${totalTabungan.toLocaleString('id-ID')}`)
console.log(`Rata-rata tabungan santri perhari: ${tabunganRataRata.toFixed(2)} `);


// Soal nomor 3
let santriMauSetoran = 1;
let kuotaSetoranHafalan = 8;

while ( santriMauSetoran <= kuotaSetoranHafalan) {
    console.log(`Santri ke-${santriMauSetoran} sedang setor hafalan`) 
    santriMauSetoran += 1
}    
console.log(`"Kuota setoran hari ini telah habis`)


// Soal nomor 4
let namaUstadz = "";
do {
    namaUstadz = prompt("Masukkan nama Ustadz penanggung jawab piket:");
} while (namaUstadz === "")

console.log(`Penanggung jawab piket hari ini: ${namaUstadz}`);


// Soal nomor 5
const nilaiTahfidz = [88, -1, 95, 100, 70, -5, 60, 100, 45, 99];
for (let i = 0; i < nilaiTahfidz.length; i++) {

    if (nilaiTahfidz[i] < 0 ) {
    console.log(`Data tidak valid dilewati: ${nilaiTahfidz[i]}`);
    continue;
    } else if (nilaiTahfidz[i] === 100) {
        console.log(`Nilai sempurna ditemukan pada data ke-${i + 1} Pemeriksaan dihentikan`);
        break
    } else {
        console.log(`Nilai ke-${i + 1}: valid.`);
        
    }
}


// Soal bonus
let jumlahHadir = 0;
let jumlahTidakHadir = 0;
const statusPiket = ["hadir", "izin", "hadir", "alpa", "hadir", "sakit" ]

for (let i = 0; i < statusPiket.length; i++) {
    if (statusPiket[i] === "hadir") {
    jumlahHadir++
    continue;
}
    jumlahTidakHadir++
}
let persentase = (jumlahHadir / statusPiket.length) * 100

console.log(`Jumlah hari hadir: ${jumlahHadir}`);
console.log(`Jumlah hari tidak hadir: ${jumlahTidakHadir}`);
console.log(`Persentase kehadiran: ${persentase.toFixed(2)}%`);
