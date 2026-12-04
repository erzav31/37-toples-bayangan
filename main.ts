// Cerita Pendek Terbaik untuk Animasi AI — u-coral-stork-91
// Program menulis satu cerita pendek orisinal ke /output/entry.txt.
// Gate: UTF-8, 1-1000 karakter, bukan hanya spasi putih.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY = `Setiap senja, Kakek Ranu menangkap bayangan. Ia memancingnya dari trotoar dengan jaring kasa, memasukkannya ke toples kaca, lalu menyusunnya di rak bambu — 37 toples berderet rapi: bayangan tukang becak, bayangan kucing oranye, bayangan anak-anak yang berlari pulang. "Bayangan yang hilang bikin orang gampang lupa jalan pulang," katanya. Cucunya, Nara, tertawa setiap kali mendengarnya. Sampai suatu sore, sebelum Nara naik bus ke kota untuk kuliah, Kakek membuka semua toples. Bayangan-bayangan itu terbang pulang, satu per satu, ke pemiliknya. Hanya satu yang tinggal — kecil, berkepang dua. "Yang itu punyamu," kata Kakek. "Biar sebagian darimu selalu tinggal di rumah." Nara naik bus sambil menangis, dan di kaca jendela, bayangannya melambai dari kursi sebelah.`;

if (STORY.length === 0 || STORY.length > 1000 || STORY.trim().length === 0) {
  throw new Error(`cerita tidak lolos gate: ${STORY.length} karakter (wajib 1-1000)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
