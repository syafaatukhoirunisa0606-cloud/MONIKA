/* =========================
   KOORDINAT 40 PETAK
========================= */

const langkah = [

/* START */
{x:620, y:620},

/* BAWAH */
{x:560, y:620},
{x:500, y:620},
{x:440, y:620},
{x:380, y:620},
{x:320, y:620},
{x:260, y:620},
{x:200, y:620},
{x:140, y:620},
{x:80, y:620},

/* TAMAN BUNGA */
{x:20, y:620},

/* KIRI */
{x:20, y:560},
{x:20, y:500},
{x:20, y:440},
{x:20, y:380},
{x:20, y:320},
{x:20, y:260},
{x:20, y:200},
{x:20, y:140},
{x:20, y:80},

/* KESEMPATAN EMAS */
{x:20, y:20},

/* ATAS */
{x:80, y:20},
{x:140, y:20},
{x:200, y:20},
{x:260, y:20},
{x:320, y:20},
{x:380, y:20},
{x:440, y:20},
{x:500, y:20},
{x:560, y:20},

/* PERISTIWA ALAM */
{x:620, y:20},

/* KANAN */
{x:620, y:80},
{x:620, y:140},
{x:620, y:200},
{x:620, y:260},
{x:620, y:320},
{x:620, y:380},
{x:620, y:440},
{x:620, y:500},
{x:620, y:560}
];

/* =========================
   SOAL
========================= */

const soal = [

"START",

"Petak 1\n\nTentukan rata-rata dari data: 2, 4, 6, 8",

"Petak 2\n\nTentukan median dari data: 2, 4, 6, 8, 10",

"Petak 3\n\nJelaskan pengertian jangkauan!",

"Petak 4\n\nJelaskan apa itu modus!",

"Petak 5\n\nApa yang dimaksud dengan rata-rata?",

"Petak 6\n\nTentukan Q1, Q2, dan Q3 dari data: 3, 5, 7, 9, 11, 13, 15",

"Petak 7\n\nTentukan jangkauan dari data: 2, 5, 8, 10",

"Petak 8\n\nTentukan modus dari data: 5, 6, 6, 7, 7, 7, 8",

"Petak 9\n\nApa yang dimaksud dengan median?",

"TAMAN BUNGA 🌸",

"Petak 10\n\nTentukan rata-rata dari data: 10, 20, 30, 40, 50",

"Petak 11\n\nData nilai: 60, 65, 70, 75, 80, 85, 90\nHitung Q1, Q2, dan Q3!",

"Petak 12\n\nTentukan median dari data: 3, 5, 7, 9, 11, 13",

"Petak 13\n\nBandingkan dua data berikut berdasarkan modus:\nA: 2, 2, 3, 4, 5\nB: 1, 2, 3, 4, 5",

"Petak 14\n\nData nilai: 60, 65, 70, 75, 80\nHitung jangkauan!",

"Petak 15\n\nJelaskan langkah-langkah menghitung rata-rata!",

"Petak 16\n\nData: 5, 10, 15, 20, 25, 30, 100\nAnalisis pengaruh nilai ekstrem terhadap median!",

"Petak 17\n\nData nilai: 70, 75, 75, 80, 85, 85, 85\nTentukan modus!",

"Petak 18\n\nJelaskan perbedaan antara Q1, Q2, dan Q3!",

"KESEMPATAN EMAS ✨",

"Petak 19\n\nData nilai: 65, 70, 75, 80, 85, 90\nHitung median!",

"Petak 20\n\nTentukan jangkauan data: 10, 20, 30, 40, 50",

"Petak 21\n\nTentukan kuartil bawah (Q1) dari data berikut: 2, 4, 6, 8, 10, 12",

"Petak 22\n\nApakah data berikut memiliki modus?\n1, 2, 3, 4, 5",

"Petak 23\n\nJelaskan cara menentukan median pada jumlah data genap!",

"Petak 24\n\nTentukan jangkauan data: 10, 20, 30, 40, 50",

"Petak 25\n\nData: 5, 10, 15, 20\nHitung rata-rata!",

"Petak 26\n\nData: 15, 18, 20, 22, 25\nHitung jangkauan!",

"Petak 27\n\nData: 4, 6, 8, 10, 12, 14, 16, 18\nTentukan posisi kuartil atas (Q3)!",

"PERISTIWA ALAM 🌪️",

"Petak 28\n\nData: 10, 20, 30, 40, 50, 60\nTentukan median!",

"Petak 29\n\nData: 10, 10, 20, 20, 30, 30\nTentukan jenis modusnya!",

"Petak 30\n\nData nilai: 70, 75, 80, 85, 90\nHitung rata-rata!",

"Petak 31\n\nData: 5, 7, 9, 11, 13, 15, 17, 19, 21\nAnalisis apakah data tersebut simetris berdasarkan nilai kuartil!",

"Petak 32\n\nData: 12, 15, 18, 20, 22\nHitung median!",

"Petak 33\n\nData: 10, 20, 30, 40, 100\nAnalisis pengaruh nilai ekstrem terhadap rata-rata!",

"Petak 34\n\nTentukan modus dari data: 2, 3, 3, 4, 5",

"Petak 35\n\nData A: 10, 20, 30, 40, 50\nData B: 25, 26, 27, 28, 29\nAnalisis mana yang lebih menyebar!",

"Petak 36\n\nSebutkan pengertian kuartil dalam statistika!"
];

/* =========================
   PEMAIN
========================= */

let posisi = [0,0,0,0];

let pemainSekarang = 0;

const namaPemain = [
  "Merah",
  "Biru",
  "Kuning",
  "Hijau"
];

/* =========================
   TAMPILKAN AWAL
========================= */

document.getElementById(
  "giliran"
).innerHTML =
  "Giliran : Pemain Merah";

tampilkanPion();

/* =========================
   DADU
========================= */

function rollDice(){

  let dadu =
    Math.floor(Math.random()*6)+1;

  posisi[pemainSekarang] += dadu;

  if(
    posisi[pemainSekarang]
    >= langkah.length
  ){

    posisi[pemainSekarang] =
      posisi[pemainSekarang]
      % langkah.length;
  }

  tampilkanPion();

  document.getElementById(
    "hasil"
  ).innerHTML =
    "Pemain "
    +
    namaPemain[pemainSekarang]
    +
    " mendapat angka "
    +
    dadu;

  /* MUNCUL SOAL */

  alert(
    soal[
      posisi[pemainSekarang]
    ]
  );

  /* GANTI GILIRAN */

  pemainSekarang++;

  if(pemainSekarang > 3){
    pemainSekarang = 0;
  }

  document.getElementById(
    "giliran"
  ).innerHTML =
    "Giliran : Pemain "
    +
    namaPemain[pemainSekarang];
}

/* =========================
   TAMPILKAN PION
========================= */

function tampilkanPion(){

  gerakPion(
    "player1",
    posisi[0],
    0,
    0
  );

  gerakPion(
    "player2",
    posisi[1],
    25,
    0
  );

  gerakPion(
    "player3",
    posisi[2],
    0,
    25
  );

  gerakPion(
    "player4",
    posisi[3],
    25,
    25
  );
}

/* =========================
   GERAKKAN PION
========================= */

function gerakPion(
  id,
  posisiIndex,
  offsetX,
  offsetY
){

  let pion =
    document.getElementById(id);

  pion.style.left =
    langkah[posisiIndex].x
    + offsetX
    + "px";

  pion.style.top =
    langkah[posisiIndex].y
    + offsetY
    + "px";
}