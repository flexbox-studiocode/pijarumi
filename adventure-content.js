/* Original Pijarumi material. School stages are learning guides, not certification. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./curriculum-content.js'),require('./fable-content.js'));else root.PijarumiAdventureContent=factory(root.PijarumiCurriculum,root.PijarumiFables);})(typeof globalThis!=='undefined'?globalThis:this,(curriculum,fables)=>{
'use strict';
const data={
  "characters": [
    {
      "id": "lumi",
      "name": "Lumi",
      "role": "Kunang-kunang yang penasaran",
      "color": "violet"
    },
    {
      "id": "nara",
      "name": "Nara",
      "role": "Kelinci pembaca dan teman diskusi",
      "color": "coral"
    },
    {
      "id": "bimo",
      "name": "Bimo",
      "role": "Kura-kura penjelajah yang teliti",
      "color": "teal"
    }
  ],
  "levels": [
    {
      "id": "amateur",
      "name": "Amatir",
      "tag": "Mulai berani",
      "description": "Sapaan, identitas, dan benda di sekitarmu.",
      "color": "violet"
    },
    {
      "id": "rookie",
      "name": "Rookie",
      "tag": "Kebiasaan sehari-hari",
      "description": "Rutinitas, waktu, dan pengalaman kemarin.",
      "color": "teal"
    },
    {
      "id": "explorer",
      "name": "Petualang",
      "tag": "Bercerita lebih jauh",
      "description": "Pengalaman, rencana, dan alasan.",
      "color": "coral"
    },
    {
      "id": "expert",
      "name": "Ahli",
      "tag": "Ide yang terhubung",
      "description": "Kemungkinan, proses, dan pendapat.",
      "color": "blue"
    },
    {
      "id": "master",
      "name": "Master",
      "tag": "Pilih kata dengan tepat",
      "description": "Nuansa makna, sikap, dan argumen.",
      "color": "violet"
    },
    {
      "id": "legend",
      "name": "Legend",
      "tag": "Berpikir kritis",
      "description": "Implikasi, gaya bahasa, dan sintesis.",
      "color": "teal"
    }
  ],
  "lessons": [
    {
      "id": "hello",
      "level": "amateur",
      "title": "Halo, teman baru",
      "goal": "Menyapa dan menjawab kabar.",
      "rule": "Hello dan Hi dipakai untuk menyapa. How are you? menanyakan kabar. Jawaban singkat dapat diikuti And you? agar percakapan berlanjut.",
      "examples": [
        [
          "Hello, Nara!",
          "Halo, Nara!"
        ],
        [
          "I am fine, thank you.",
          "Aku baik, terima kasih."
        ],
        [
          "See you tomorrow.",
          "Sampai jumpa besok."
        ]
      ],
      "challenge": "Sapa seseorang dan tanyakan kabarnya.",
      "questions": [
        {
          "prompt": "Apa tanggapan yang cocok untuk How are you?",
          "options": [
            "I am fine, thanks.",
            "My name is Monday.",
            "Three books."
          ],
          "answer": 0,
          "why": "Pertanyaan itu menanyakan kabar, bukan nama atau jumlah."
        },
        {
          "prompt": "Pilih sapaan untuk pagi hari.",
          "options": [
            "Good night.",
            "Good morning.",
            "Goodbye."
          ],
          "answer": 1,
          "why": "Good morning dipakai untuk menyapa pada pagi hari."
        },
        {
          "prompt": "Apa arti See you tomorrow?",
          "options": [
            "Aku melihatmu sekarang.",
            "Selamat tidur.",
            "Sampai jumpa besok."
          ],
          "answer": 2,
          "why": "Tomorrow berarti besok; ungkapan ini dipakai saat berpamitan."
        }
      ]
    },
    {
      "id": "identity",
      "level": "amateur",
      "title": "Aku adalah ...",
      "goal": "Memperkenalkan nama dan asal.",
      "rule": "Gunakan I am untuk identitas dan keadaan. Gunakan I am from untuk asal. My diikuti kata benda, misalnya my name atau my friend.",
      "examples": [
        [
          "My name is Bimo.",
          "Namaku Bimo."
        ],
        [
          "I am from Indonesia.",
          "Aku berasal dari Indonesia."
        ],
        [
          "This is my friend.",
          "Ini temanku."
        ]
      ],
      "challenge": "Perkenalkan namamu dan tempat asalmu dalam dua kalimat.",
      "questions": [
        {
          "prompt": "Lengkapi: I ___ a student.",
          "options": [
            "are",
            "am",
            "is"
          ],
          "answer": 1,
          "why": "I berpasangan dengan am."
        },
        {
          "prompt": "Pertanyaan yang menanyakan asal adalah ...",
          "options": [
            "Where are you from?",
            "How many books?",
            "What colour is it?"
          ],
          "answer": 0,
          "why": "Where are you from? menanyakan asal seseorang."
        },
        {
          "prompt": "Pilih ungkapan yang benar.",
          "options": [
            "My am Lumi.",
            "I name is Lumi.",
            "My name is Lumi."
          ],
          "answer": 2,
          "why": "My menerangkan kepunyaan dan diikuti name."
        }
      ]
    },
    {
      "id": "objects",
      "level": "amateur",
      "title": "Dunia kecilku",
      "goal": "Mendeskripsikan warna dan jumlah.",
      "rule": "Kata sifat biasanya diletakkan sebelum kata benda: a blue bag. Gunakan is untuk satu benda dan are untuk banyak benda. Setelah angka dua atau lebih, book menjadi books.",
      "examples": [
        [
          "It is a green book.",
          "Itu sebuah buku hijau."
        ],
        [
          "I have two apples.",
          "Aku punya dua apel."
        ],
        [
          "The bags are blue.",
          "Tas-tas itu biru."
        ]
      ],
      "challenge": "Sebutkan warna dan jumlah dua benda di dekatmu.",
      "questions": [
        {
          "prompt": "Mana yang berarti sebuah tas biru?",
          "options": [
            "A bag blue",
            "A blue bag",
            "Blue a bag"
          ],
          "answer": 1,
          "why": "Dalam frasa ini, blue diletakkan sebelum bag."
        },
        {
          "prompt": "Lengkapi: two ___.",
          "options": [
            "book",
            "a book",
            "books"
          ],
          "answer": 2,
          "why": "Gunakan bentuk jamak setelah two."
        },
        {
          "prompt": "Lengkapi: The apple ___ green.",
          "options": [
            "is",
            "are",
            "am"
          ],
          "answer": 0,
          "why": "The apple adalah subjek tunggal, jadi memakai is."
        }
      ]
    },
    {
      "id": "routines",
      "level": "rookie",
      "title": "Hari-hariku",
      "goal": "Menjelaskan rutinitas dengan simple present.",
      "rule": "Gunakan kata kerja dasar untuk I/you/we/they. Dengan he/she/it pada kalimat positif, banyak kata kerja mendapat -s. Pertanyaan memakai do atau does, diikuti kata kerja dasar.",
      "examples": [
        [
          "I read every morning.",
          "Aku membaca setiap pagi."
        ],
        [
          "Nara reads after lunch.",
          "Nara membaca setelah makan siang."
        ],
        [
          "Does Bimo walk to school?",
          "Apakah Bimo berjalan ke sekolah?"
        ]
      ],
      "challenge": "Tulis satu kebiasaanmu dan satu kebiasaan temanmu.",
      "questions": [
        {
          "prompt": "Lengkapi: She ___ every day.",
          "options": [
            "read",
            "reads",
            "reading"
          ],
          "answer": 1,
          "why": "Subjek she dalam simple present positif memakai reads."
        },
        {
          "prompt": "Pilih pertanyaan yang tepat.",
          "options": [
            "Does he plays?",
            "Do he play?",
            "Does he play?"
          ],
          "answer": 2,
          "why": "Setelah does, gunakan kata kerja dasar play."
        },
        {
          "prompt": "Every morning menunjukkan ...",
          "options": [
            "Rutinitas",
            "Kejadian sekali di masa lalu",
            "Larangan"
          ],
          "answer": 0,
          "why": "Ungkapan ini berarti setiap pagi, sehingga cocok untuk kebiasaan."
        }
      ]
    },
    {
      "id": "now",
      "level": "rookie",
      "title": "Apa yang sedang terjadi?",
      "goal": "Membedakan kegiatan sekarang dari kebiasaan.",
      "rule": "Present continuous dibentuk dengan am/is/are + kata kerja -ing. Gunakan untuk kejadian yang sedang berlangsung. Bentuk simple present lazim dipakai untuk rutinitas.",
      "examples": [
        [
          "Lumi is reading now.",
          "Lumi sedang membaca sekarang."
        ],
        [
          "We are making a kite.",
          "Kami sedang membuat layang-layang."
        ],
        [
          "I read on Sundays.",
          "Aku membaca pada hari Minggu."
        ]
      ],
      "challenge": "Bandingkan satu kebiasaanmu dengan kegiatan yang sedang kamu lakukan.",
      "questions": [
        {
          "prompt": "Lengkapi: They ___ cooking now.",
          "options": [
            "is",
            "are",
            "am"
          ],
          "answer": 1,
          "why": "They berpasangan dengan are."
        },
        {
          "prompt": "Pilih kalimat untuk kegiatan yang sedang berlangsung.",
          "options": [
            "I walk every day.",
            "I walked yesterday.",
            "I am walking now."
          ],
          "answer": 2,
          "why": "Am walking menyatakan kegiatan yang sedang berlangsung."
        },
        {
          "prompt": "Pilih bentuk lengkap.",
          "options": [
            "She is drawing.",
            "She drawing.",
            "She is draw."
          ],
          "answer": 0,
          "why": "Present continuous membutuhkan is dan drawing."
        }
      ]
    },
    {
      "id": "yesterday",
      "level": "rookie",
      "title": "Cerita kemarin",
      "goal": "Menceritakan peristiwa selesai di masa lalu.",
      "rule": "Simple past dipakai untuk peristiwa selesai. Banyak kata kerja mendapat -ed, tetapi bentuk tidak beraturan perlu dipelajari, misalnya go → went. Setelah did not, gunakan kata kerja dasar.",
      "examples": [
        [
          "We visited the garden yesterday.",
          "Kami mengunjungi taman kemarin."
        ],
        [
          "Bimo went home early.",
          "Bimo pulang lebih awal."
        ],
        [
          "I did not see the bird.",
          "Aku tidak melihat burung itu."
        ]
      ],
      "challenge": "Ceritakan satu kegiatan kemarin, lalu satu hal yang tidak kamu lakukan.",
      "questions": [
        {
          "prompt": "Bentuk lampau go adalah ...",
          "options": [
            "goed",
            "goes",
            "went"
          ],
          "answer": 2,
          "why": "Go adalah kata kerja tidak beraturan: go → went."
        },
        {
          "prompt": "Pilih kalimat negatif yang tepat.",
          "options": [
            "I did not went.",
            "I did not go.",
            "I not went."
          ],
          "answer": 1,
          "why": "Did sudah menandai lampau; kata kerja berikutnya kembali ke go."
        },
        {
          "prompt": "Yesterday berarti ...",
          "options": [
            "Kemarin",
            "Besok",
            "Setiap hari"
          ],
          "answer": 0,
          "why": "Yesterday memberi penanda waktu masa lalu."
        }
      ]
    },
    {
      "id": "experiences",
      "level": "explorer",
      "title": "Pernahkah kamu?",
      "goal": "Membicarakan pengalaman tanpa waktu lampau tertentu.",
      "rule": "Present perfect memakai have/has + past participle: have seen, has visited. Untuk pengalaman, waktu terjadinya tidak disebutkan secara spesifik. Jika memakai yesterday, gunakan simple past.",
      "examples": [
        [
          "I have seen a rainbow.",
          "Aku pernah melihat pelangi."
        ],
        [
          "Nara has visited the island.",
          "Nara pernah mengunjungi pulau itu."
        ],
        [
          "Have you ever made a kite?",
          "Pernahkah kamu membuat layang-layang?"
        ]
      ],
      "challenge": "Tulis pengalaman yang pernah kamu lakukan tanpa menyebut tanggal.",
      "questions": [
        {
          "prompt": "Lengkapi: She ___ visited the lake.",
          "options": [
            "have",
            "has",
            "is"
          ],
          "answer": 1,
          "why": "She memakai has pada present perfect."
        },
        {
          "prompt": "Pilih kalimat yang tepat untuk waktu spesifik yesterday.",
          "options": [
            "I have gone there yesterday.",
            "I go there yesterday.",
            "I went there yesterday."
          ],
          "answer": 2,
          "why": "Waktu lampau spesifik memakai simple past."
        },
        {
          "prompt": "Have you ever ...? biasanya menanyakan ...",
          "options": [
            "Pengalaman",
            "Jumlah benda",
            "Warna"
          ],
          "answer": 0,
          "why": "Ever dalam pertanyaan ini berarti pernah dalam hidupmu."
        }
      ]
    },
    {
      "id": "plans",
      "level": "explorer",
      "title": "Rencana di depan",
      "goal": "Membahas niat dan prediksi.",
      "rule": "Be going to + kata kerja dasar dapat menyatakan rencana yang sudah dipikirkan. Will sering dipakai untuk keputusan saat berbicara atau prediksi. Konteks menentukan pilihan; keduanya tidak selalu berlawanan.",
      "examples": [
        [
          "We are going to plant a tree.",
          "Kami berencana menanam pohon."
        ],
        [
          "The bag is heavy. I will help you.",
          "Tasnya berat. Aku akan membantumu."
        ],
        [
          "I think it will rain.",
          "Kurasa hujan akan turun."
        ]
      ],
      "challenge": "Ceritakan rencana akhir pekan dan tawarkan bantuan spontan.",
      "questions": [
        {
          "prompt": "Lengkapi: I am going to ___ a story.",
          "options": [
            "write",
            "wrote",
            "writing"
          ],
          "answer": 0,
          "why": "Setelah going to gunakan kata kerja dasar write."
        },
        {
          "prompt": "Teman menjatuhkan bukunya. Tawaran spontan yang cocok?",
          "options": [
            "I helped yesterday.",
            "I will help you.",
            "I have helped last week."
          ],
          "answer": 1,
          "why": "Will cocok untuk keputusan membantu yang dibuat saat itu."
        },
        {
          "prompt": "Pilih bentuk yang benar.",
          "options": [
            "We going to read.",
            "We are going to reading.",
            "We are going to read."
          ],
          "answer": 2,
          "why": "Bentuk ini memerlukan are dan kata kerja dasar read."
        }
      ]
    },
    {
      "id": "reasons",
      "level": "explorer",
      "title": "Karena, tetapi, jadi",
      "goal": "Menghubungkan alasan dan akibat.",
      "rule": "Because memperkenalkan alasan, so memperkenalkan akibat, dan although menunjukkan pertentangan. Dalam pola ini, hindari although ... but ... sekaligus; pilih although atau but.",
      "examples": [
        [
          "We stayed inside because it rained.",
          "Kami tetap di dalam karena hujan."
        ],
        [
          "It rained, so we stayed inside.",
          "Hujan turun, jadi kami tetap di dalam."
        ],
        [
          "Although it rained, we went out.",
          "Meskipun hujan, kami keluar."
        ]
      ],
      "challenge": "Hubungkan dua ide memakai because, lalu ubah dengan so.",
      "questions": [
        {
          "prompt": "Lengkapi: I was tired, ___ I rested.",
          "options": [
            "because",
            "so",
            "although"
          ],
          "answer": 1,
          "why": "Beristirahat adalah akibat dari merasa lelah."
        },
        {
          "prompt": "Pilih kalimat yang tepat.",
          "options": [
            "Although it was cold, we walked.",
            "Although it was cold, but we walked.",
            "Because cold although walked."
          ],
          "answer": 0,
          "why": "Although sudah menandai pertentangan; but tidak diperlukan."
        },
        {
          "prompt": "Because dipakai untuk memperkenalkan ...",
          "options": [
            "Akibat",
            "Sapaan",
            "Alasan"
          ],
          "answer": 2,
          "why": "Klausa sesudah because menjelaskan alasannya."
        }
      ]
    },
    {
      "id": "conditions",
      "level": "expert",
      "title": "Jika dunia berbeda",
      "goal": "Membedakan kemungkinan nyata dan pengandaian.",
      "rule": "First conditional sering memakai if + present, lalu will + kata kerja untuk kemungkinan masa depan. Second conditional memakai if + past, lalu would + kata kerja untuk situasi yang dibayangkan.",
      "examples": [
        [
          "If it rains, we will stay here.",
          "Jika hujan, kami akan tetap di sini."
        ],
        [
          "If I had wings, I would fly.",
          "Jika aku punya sayap, aku akan terbang."
        ],
        [
          "What would you do if you found a key?",
          "Apa yang akan kamu lakukan jika menemukan kunci?"
        ]
      ],
      "challenge": "Buat satu kemungkinan besok dan satu pengandaian imajinatif.",
      "questions": [
        {
          "prompt": "Lengkapi: If I had more time, I ___ read more.",
          "options": [
            "will",
            "would",
            "am"
          ],
          "answer": 1,
          "why": "Had dengan would membentuk pengandaian second conditional."
        },
        {
          "prompt": "Pilih first conditional yang tepat.",
          "options": [
            "If it rains, we will wait.",
            "If it will rain, we wait.",
            "If it rained, we waiting."
          ],
          "answer": 0,
          "why": "Dalam pola dasar ini, klausa if memakai present rains."
        },
        {
          "prompt": "If I had wings, I would fly menggambarkan ...",
          "options": [
            "Laporan kebiasaan",
            "Kejadian lampau pasti",
            "Situasi yang dibayangkan"
          ],
          "answer": 2,
          "why": "Kalimat ini membayangkan keadaan yang tidak nyata bagi penuturnya."
        }
      ]
    },
    {
      "id": "process",
      "level": "expert",
      "title": "Bagaimana sesuatu dibuat",
      "goal": "Memusatkan perhatian pada proses dengan passive voice.",
      "rule": "Passive voice dibentuk dengan be + past participle. Waktunya ditandai oleh be: is made untuk present, was made untuk past. Pelaku dengan by bisa dihilangkan jika tidak penting.",
      "examples": [
        [
          "The bridge was built in May.",
          "Jembatan itu dibangun pada bulan Mei."
        ],
        [
          "These books are printed locally.",
          "Buku-buku ini dicetak secara lokal."
        ],
        [
          "The map was drawn by Nara.",
          "Peta itu digambar oleh Nara."
        ]
      ],
      "challenge": "Jelaskan proses pembuatan benda di sekitarmu tanpa menyebut pelaku.",
      "questions": [
        {
          "prompt": "Lengkapi: The letter ___ written yesterday.",
          "options": [
            "is",
            "was",
            "were"
          ],
          "answer": 1,
          "why": "Yesterday memerlukan past; subjek tunggal memakai was."
        },
        {
          "prompt": "Pilih bentuk pasif.",
          "options": [
            "Nara draws a map.",
            "Nara is drawing.",
            "A map is drawn by Nara."
          ],
          "answer": 2,
          "why": "Is + drawn menandai passive voice."
        },
        {
          "prompt": "Mengapa pelaku dalam kalimat pasif kadang tidak disebut?",
          "options": [
            "Karena fokusnya pada tindakan atau hasil",
            "Karena pasif selalu tanpa pelaku",
            "Karena kalimat tidak boleh punya subjek"
          ],
          "answer": 0,
          "why": "Pelaku bisa disebut dengan by, tetapi tidak wajib jika tidak relevan."
        }
      ]
    },
    {
      "id": "opinions",
      "level": "expert",
      "title": "Setuju dengan alasan",
      "goal": "Menyampaikan pendapat secara jelas dan sopan.",
      "rule": "Pendapat yang kuat menyebut klaim, alasan, dan contoh. I see your point, but ... mengakui sudut pandang lain sebelum berbeda pendapat. Contoh membantu alasan, tetapi satu contoh belum membuktikan semua keadaan.",
      "examples": [
        [
          "I think the library should open earlier.",
          "Menurutku perpustakaan sebaiknya buka lebih awal."
        ],
        [
          "For example, some students arrive at seven.",
          "Misalnya, beberapa murid tiba pukul tujuh."
        ],
        [
          "I see your point, but cost matters too.",
          "Aku memahami maksudmu, tetapi biaya juga penting."
        ]
      ],
      "challenge": "Ajukan satu usulan, alasan, dan contoh, lalu akui satu keterbatasannya.",
      "questions": [
        {
          "prompt": "Tanggapan berbeda pendapat yang paling sopan?",
          "options": [
            "You are always wrong.",
            "I see your point, but I have a concern.",
            "That is stupid."
          ],
          "answer": 1,
          "why": "Ungkapan ini mengakui pandangan lain lalu menyampaikan keberatan."
        },
        {
          "prompt": "Apa fungsi for example?",
          "options": [
            "Memberikan contoh pendukung",
            "Mengganti semua bukti",
            "Menyatakan waktu lampau"
          ],
          "answer": 0,
          "why": "For example memperkenalkan ilustrasi yang mendukung penjelasan."
        },
        {
          "prompt": "Pendapat yang paling didukung alasan adalah ...",
          "options": [
            "Open earlier.",
            "Everyone agrees with me.",
            "Open earlier because students arrive before eight."
          ],
          "answer": 2,
          "why": "Klausa because memberi alasan untuk usulan tersebut."
        }
      ]
    },
    {
      "id": "hedging",
      "level": "master",
      "title": "Tidak semua harus mutlak",
      "goal": "Membatasi klaim sesuai kekuatan bukti.",
      "rule": "May, might, appears to, dan tends to dapat mengurangi kepastian. Pilih pembatas sesuai bukti, bukan untuk membuat kalimat kabur. Beberapa murid menyukai kegiatan tidak berarti semua murid menyukainya.",
      "examples": [
        [
          "The results suggest that practice may help.",
          "Hasilnya mengisyaratkan bahwa latihan mungkin membantu."
        ],
        [
          "This approach tends to save time.",
          "Pendekatan ini cenderung menghemat waktu."
        ],
        [
          "The sample is too small to generalise.",
          "Sampelnya terlalu kecil untuk digeneralisasi."
        ]
      ],
      "challenge": "Ubah satu klaim mutlak menjadi klaim yang sesuai bukti terbatas.",
      "questions": [
        {
          "prompt": "Dengan bukti terbatas, mana yang paling berhati-hati?",
          "options": [
            "This always works for everyone.",
            "This may help some learners.",
            "This proves everything."
          ],
          "answer": 1,
          "why": "May dan some membatasi kepastian serta cakupan klaim."
        },
        {
          "prompt": "Tends to berarti ...",
          "options": [
            "Cenderung",
            "Tidak pernah",
            "Pasti selalu"
          ],
          "answer": 0,
          "why": "Tends to menunjukkan kecenderungan, bukan jaminan."
        },
        {
          "prompt": "Mengapa ukuran sampel penting?",
          "options": [
            "Sampel kecil selalu salah.",
            "Ukuran sampel mengubah grammar.",
            "Sampel terbatas membatasi generalisasi."
          ],
          "answer": 2,
          "why": "Temuan dari kelompok kecil belum tentu berlaku luas."
        }
      ]
    },
    {
      "id": "register",
      "level": "master",
      "title": "Kata yang pas untuk situasi",
      "goal": "Menyesuaikan tingkat formalitas.",
      "rule": "Register adalah pilihan bahasa sesuai hubungan, tujuan, dan situasi. Permintaan formal dapat memakai Would you mind ...? dengan -ing. Bentuk santai tetap tepat untuk teman dekat; formal tidak selalu lebih baik.",
      "examples": [
        [
          "Could you clarify the deadline?",
          "Bisakah Anda memperjelas tenggatnya?"
        ],
        [
          "Would you mind checking this paragraph?",
          "Apakah Anda berkenan memeriksa paragraf ini?"
        ],
        [
          "Can you take a look?",
          "Bisa lihat sebentar?"
        ]
      ],
      "challenge": "Tulis permintaan yang sama untuk teman dan untuk surat resmi.",
      "questions": [
        {
          "prompt": "Lengkapi: Would you mind ___ the window?",
          "options": [
            "open",
            "opening",
            "opened"
          ],
          "answer": 1,
          "why": "Would you mind diikuti bentuk -ing."
        },
        {
          "prompt": "Untuk meminta penjelasan tenggat dalam email resmi, pilih ...",
          "options": [
            "Hey, deadline??",
            "Tell me now.",
            "Could you clarify the deadline?"
          ],
          "answer": 2,
          "why": "Bentuk ini jelas dan sopan untuk konteks formal."
        },
        {
          "prompt": "Pemilihan register terutama bergantung pada ...",
          "options": [
            "Hubungan, tujuan, dan situasi",
            "Jumlah huruf dalam nama",
            "Selalu memakai kata tersulit"
          ],
          "answer": 0,
          "why": "Bahasa yang sesuai konteks lebih efektif daripada sekadar rumit."
        }
      ]
    },
    {
      "id": "counterargument",
      "level": "master",
      "title": "Melihat sisi lain",
      "goal": "Menyusun argumen dan tanggapan yang adil.",
      "rule": "However menandai peralihan yang berlawanan; nevertheless mengakui keberatan sambil mempertahankan poin. Tanggapi versi terkuat dari pendapat lain, bukan versi yang dipelintir.",
      "examples": [
        [
          "Longer hours would improve access; however, staffing costs would rise.",
          "Jam lebih panjang meningkatkan akses; namun, biaya staf naik."
        ],
        [
          "The concern is valid. Nevertheless, a trial could help.",
          "Kekhawatirannya beralasan. Meski demikian, uji coba bisa membantu."
        ],
        [
          "A limited pilot would test both claims.",
          "Uji coba terbatas dapat menguji kedua klaim."
        ]
      ],
      "challenge": "Tulis usulan, keberatan yang masuk akal, dan kompromi yang bisa diuji.",
      "questions": [
        {
          "prompt": "Apa fungsi however dalam argumen?",
          "options": [
            "Menandai pertentangan",
            "Menyatakan jumlah",
            "Mengulang sapaan"
          ],
          "answer": 0,
          "why": "However menghubungkan ide yang berlawanan atau membatasi ide sebelumnya."
        },
        {
          "prompt": "Tanggapan paling adil terhadap keberatan biaya?",
          "options": [
            "Anyone who disagrees hates reading.",
            "Staffing costs matter; let us test a shorter trial.",
            "Costs do not exist."
          ],
          "answer": 1,
          "why": "Tanggapan ini mengakui biaya dan menawarkan cara mengujinya."
        },
        {
          "prompt": "Mengapa pilot terbatas bermanfaat?",
          "options": [
            "Menjamin hasil untuk selamanya",
            "Menghilangkan kebutuhan bukti",
            "Menguji usulan sebelum diterapkan luas"
          ],
          "answer": 2,
          "why": "Uji coba membantu mengumpulkan bukti dengan cakupan yang terkendali."
        }
      ]
    },
    {
      "id": "inference",
      "level": "legend",
      "title": "Makna di balik kata",
      "goal": "Membedakan pernyataan langsung dan inferensi.",
      "rule": "Inferensi adalah kesimpulan yang ditarik dari petunjuk. Bedakan apa yang tertulis dari apa yang mungkin tersirat. Satu petunjuk bisa mendukung beberapa penjelasan, jadi hindari kepastian yang berlebihan.",
      "examples": [
        [
          "The lights were off, yet a warm cup stood on the desk.",
          "Lampu padam, tetapi ada cangkir hangat di meja."
        ],
        [
          "Someone may have been there recently.",
          "Seseorang mungkin baru saja berada di sana."
        ],
        [
          "The text does not identify the visitor.",
          "Teksnya tidak menyebut identitas pengunjung."
        ]
      ],
      "challenge": "Cari satu petunjuk, buat inferensi, lalu sebutkan penjelasan alternatif.",
      "questions": [
        {
          "prompt": "Dari cangkir hangat, inferensi paling masuk akal adalah ...",
          "options": [
            "Nara pasti pelakunya.",
            "Seseorang mungkin baru saja di sana.",
            "Tidak ada yang pernah masuk."
          ],
          "answer": 1,
          "why": "Kehangatan memberi petunjuk waktu, tetapi tidak menunjukkan identitas."
        },
        {
          "prompt": "Mana yang merupakan fakta langsung dari contoh?",
          "options": [
            "Lampu padam.",
            "Pengunjungnya pasti Nara.",
            "Semua orang pergi kemarin."
          ],
          "answer": 0,
          "why": "Kalimat contoh secara eksplisit menyatakan lampu padam."
        },
        {
          "prompt": "Inferensi yang baik sebaiknya ...",
          "options": [
            "Mengabaikan petunjuk",
            "Selalu menyebut pasti",
            "Mengakui alternatif yang masuk akal"
          ],
          "answer": 2,
          "why": "Alternatif membantu membedakan dugaan dari kepastian."
        }
      ]
    },
    {
      "id": "rhetoric",
      "level": "legend",
      "title": "Gaya yang punya tujuan",
      "goal": "Mengenali metafora dan efek retoris.",
      "rule": "Metafora membandingkan secara tersirat: a bridge between generations bukan selalu jembatan fisik. Repetition dapat menekankan ide. Jelaskan efek pilihan bahasa dengan bukti dari teks, bukan sekadar memberi label.",
      "examples": [
        [
          "The library is a bridge between generations.",
          "Perpustakaan adalah jembatan antargenerasi."
        ],
        [
          "We read to question. We read to connect.",
          "Kita membaca untuk bertanya. Kita membaca untuk terhubung."
        ],
        [
          "The repeated opening emphasises shared purpose.",
          "Pengulangan pembuka menekankan tujuan bersama."
        ]
      ],
      "challenge": "Buat metafora tentang belajar, lalu jelaskan maksudnya dengan bahasa biasa.",
      "questions": [
        {
          "prompt": "Bridge between generations dalam contoh berarti ...",
          "options": [
            "Hubungan antargenerasi",
            "Struktur beton yang pasti ada",
            "Larangan membaca"
          ],
          "answer": 0,
          "why": "Bridge menjadi metafora untuk penghubung."
        },
        {
          "prompt": "Efek pengulangan We read to ... yang paling didukung teks?",
          "options": [
            "Membuktikan biaya buku",
            "Menekankan beberapa tujuan membaca",
            "Mengubah kalimat menjadi lampau"
          ],
          "answer": 1,
          "why": "Pembuka yang diulang menonjolkan tujuan bersama."
        },
        {
          "prompt": "Analisis yang paling lengkap adalah ...",
          "options": [
            "Ada metafora.",
            "Semua metafora berarti sama.",
            "Bridge menggambarkan perpustakaan sebagai penghubung usia yang berbeda."
          ],
          "answer": 2,
          "why": "Jawaban ini menyebut pilihan kata dan menjelaskan efek maknanya."
        }
      ]
    },
    {
      "id": "synthesis",
      "level": "legend",
      "title": "Satukan tanpa menyamakan",
      "goal": "Membandingkan sumber dan menyusun kesimpulan terbatas.",
      "rule": "Sintesis menghubungkan temuan, persamaan, dan perbedaan sumber. Jika satu sumber mengukur kecepatan dan sumber lain mengukur pemahaman, hasilnya tidak otomatis bertentangan. Jelaskan apa yang belum dapat disimpulkan.",
      "examples": [
        [
          "Report A measured reading speed; report B examined understanding.",
          "Laporan A mengukur kecepatan baca; laporan B meneliti pemahaman."
        ],
        [
          "Together, they suggest a trade-off worth testing.",
          "Bersama-sama, keduanya mengisyaratkan kompromi yang layak diuji."
        ],
        [
          "Neither report establishes a universal rule.",
          "Tak satu pun menetapkan aturan yang berlaku universal."
        ]
      ],
      "challenge": "Bandingkan dua pendapat: apa yang diukur, apa yang sama, dan apa batasnya?",
      "questions": [
        {
          "prompt": "Dua laporan mengukur hal berbeda. Langkah pertama terbaik?",
          "options": [
            "Nyatakan salah satunya pasti palsu.",
            "Samakan semua hasilnya.",
            "Bandingkan tujuan dan ukuran hasilnya."
          ],
          "answer": 2,
          "why": "Perbedaan ukuran hasil perlu dipahami sebelum menilai pertentangan."
        },
        {
          "prompt": "Neither report establishes a universal rule berarti ...",
          "options": [
            "Kedua laporan tidak menetapkan aturan universal.",
            "Keduanya membuktikan semua hal.",
            "Tidak ada laporan sama sekali."
          ],
          "answer": 0,
          "why": "Neither menolak pernyataan itu untuk kedua laporan."
        },
        {
          "prompt": "Kesimpulan sintesis yang paling proporsional?",
          "options": [
            "Metode ini selalu terbaik.",
            "Temuan awal menyarankan uji lanjutan pada kedua ukuran.",
            "Tidak perlu membaca sumber lagi."
          ],
          "answer": 1,
          "why": "Kesimpulan ini menghubungkan temuan sambil mengakui kebutuhan bukti tambahan."
        }
      ]
    }
  ],
  "dialogues": [
    {
      "id": "garden-meeting",
      "level": "amateur",
      "title": "Pertemuan di taman",
      "setting": "Lumi bertemu Nara untuk pertama kali.",
      "focus": "Sapa, kenalkan diri, lalu ajukan pertanyaan balik.",
      "lines": [
        {
          "who": "lumi",
          "en": "Hello! My name is Lumi.",
          "id": "Halo! Namaku Lumi."
        },
        {
          "who": "nara",
          "en": "Hi, Lumi. I am Nara.",
          "id": "Hai, Lumi. Aku Nara."
        },
        {
          "who": "lumi",
          "en": "Nice to meet you. Where are you from?",
          "id": "Senang bertemu denganmu. Dari mana asalmu?"
        },
        {
          "who": "nara",
          "en": "I am from the hill. And you?",
          "id": "Aku berasal dari bukit. Kalau kamu?"
        },
        {
          "who": "lumi",
          "en": "I live near the river.",
          "id": "Aku tinggal dekat sungai."
        },
        {
          "who": "nara",
          "en": "Let us read together!",
          "id": "Ayo membaca bersama!"
        }
      ],
      "questions": [
        {
          "prompt": "Siapa yang berasal dari bukit?",
          "options": [
            "Lumi",
            "Nara",
            "Tidak disebutkan"
          ],
          "answer": 1,
          "why": "Nara mengatakan I am from the hill."
        },
        {
          "prompt": "And you? digunakan untuk ...",
          "options": [
            "Mengakhiri percakapan dengan marah",
            "Menanyakan jumlah",
            "Mengembalikan pertanyaan kepada lawan bicara"
          ],
          "answer": 2,
          "why": "Nara mengajak Lumi menjawab pertanyaan yang sama."
        }
      ]
    },
    {
      "id": "busy-morning",
      "level": "rookie",
      "title": "Pagi yang sibuk",
      "setting": "Bimo mencari temannya di perpustakaan.",
      "focus": "Bandingkan kebiasaan dan kegiatan saat ini.",
      "lines": [
        {
          "who": "bimo",
          "en": "Do you read here every morning?",
          "id": "Apakah kamu membaca di sini setiap pagi?"
        },
        {
          "who": "nara",
          "en": "Yes, I usually read before class.",
          "id": "Ya, aku biasanya membaca sebelum kelas."
        },
        {
          "who": "bimo",
          "en": "What are you reading now?",
          "id": "Apa yang sedang kamu baca sekarang?"
        },
        {
          "who": "nara",
          "en": "I am reading a story about a lost kite.",
          "id": "Aku sedang membaca cerita tentang layang-layang yang hilang."
        },
        {
          "who": "bimo",
          "en": "I made a kite yesterday.",
          "id": "Aku membuat layang-layang kemarin."
        },
        {
          "who": "nara",
          "en": "Then you can help me understand this page!",
          "id": "Kalau begitu, kamu bisa membantuku memahami halaman ini!"
        }
      ],
      "questions": [
        {
          "prompt": "Apa yang Bimo lakukan kemarin?",
          "options": [
            "Membuat layang-layang",
            "Membeli buku",
            "Membaca sebelum kelas"
          ],
          "answer": 0,
          "why": "Bimo mengatakan I made a kite yesterday."
        },
        {
          "prompt": "Usually read menunjukkan ...",
          "options": [
            "Kegiatan yang pasti telah selesai",
            "Rutinitas",
            "Rencana tahun depan"
          ],
          "answer": 1,
          "why": "Usually menyatakan kebiasaan yang lazim dilakukan."
        }
      ]
    },
    {
      "id": "island-plan",
      "level": "explorer",
      "title": "Rencana ke pulau",
      "setting": "Ketiganya merencanakan perjalanan membaca.",
      "focus": "Tanyakan pengalaman dan tawarkan bantuan.",
      "lines": [
        {
          "who": "lumi",
          "en": "Have you ever visited Lantern Island?",
          "id": "Pernahkah kamu mengunjungi Pulau Lentera?"
        },
        {
          "who": "bimo",
          "en": "Yes, I went there last summer.",
          "id": "Ya, aku ke sana musim panas lalu."
        },
        {
          "who": "nara",
          "en": "We are going to take books to the children.",
          "id": "Kami berencana membawa buku untuk anak-anak."
        },
        {
          "who": "lumi",
          "en": "Those boxes look heavy. I will carry one.",
          "id": "Kotak-kotak itu tampak berat. Aku akan membawa satu."
        },
        {
          "who": "bimo",
          "en": "If we leave early, we will arrive before lunch.",
          "id": "Jika berangkat awal, kita akan tiba sebelum makan siang."
        },
        {
          "who": "nara",
          "en": "Good idea. Let us check the weather first.",
          "id": "Ide bagus. Ayo periksa cuaca dahulu."
        }
      ],
      "questions": [
        {
          "prompt": "Mengapa mereka akan pergi ke pulau?",
          "options": [
            "Mencari kotak kosong",
            "Membawa buku untuk anak-anak",
            "Membeli kapal"
          ],
          "answer": 1,
          "why": "Nara menyebut tujuan membawa buku kepada anak-anak."
        },
        {
          "prompt": "Bagian mana menunjukkan tawaran spontan?",
          "options": [
            "I will carry one.",
            "I went there last summer.",
            "Have you ever visited?"
          ],
          "answer": 0,
          "why": "Lumi langsung menawarkan bantuan ketika melihat kotak berat."
        }
      ]
    },
    {
      "id": "library-debate",
      "level": "expert",
      "title": "Jam buka perpustakaan",
      "setting": "Nara mengusulkan jam buka baru.",
      "focus": "Berpendapat dengan alasan dan mengakui keberatan.",
      "lines": [
        {
          "who": "nara",
          "en": "I think the library should open an hour earlier.",
          "id": "Menurutku perpustakaan sebaiknya buka satu jam lebih awal."
        },
        {
          "who": "bimo",
          "en": "What would that change for students?",
          "id": "Apa dampaknya bagi para murid?"
        },
        {
          "who": "nara",
          "en": "Some arrive early and need a quiet place to read.",
          "id": "Beberapa datang lebih awal dan membutuhkan tempat tenang untuk membaca."
        },
        {
          "who": "bimo",
          "en": "I see your point, but someone would need to supervise.",
          "id": "Aku memahami maksudmu, tetapi seseorang perlu mengawasi."
        },
        {
          "who": "lumi",
          "en": "Could we try it one morning a week?",
          "id": "Bisakah kita mencobanya satu pagi setiap minggu?"
        },
        {
          "who": "nara",
          "en": "Yes. A small trial would show us what is needed.",
          "id": "Ya. Uji coba kecil akan menunjukkan apa yang dibutuhkan."
        }
      ],
      "questions": [
        {
          "prompt": "Apa keberatan Bimo?",
          "options": [
            "Murid tidak boleh membaca",
            "Perpustakaan tidak punya pintu",
            "Diperlukan pengawas"
          ],
          "answer": 2,
          "why": "Bimo menyebut someone would need to supervise."
        },
        {
          "prompt": "Apa kompromi yang diajukan Lumi?",
          "options": [
            "Mencoba satu pagi setiap minggu",
            "Menutup semua perpustakaan",
            "Langsung membuka sepanjang malam"
          ],
          "answer": 0,
          "why": "Lumi mengusulkan percobaan terbatas sebelum perubahan besar."
        }
      ]
    },
    {
      "id": "evidence-meeting",
      "level": "master",
      "title": "Bukti sebelum kesimpulan",
      "setting": "Teman-teman mengevaluasi percobaan jam buka.",
      "focus": "Batasi klaim dan usulkan langkah berikutnya.",
      "lines": [
        {
          "who": "bimo",
          "en": "Attendance rose during the trial, but we observed only two mornings.",
          "id": "Kehadiran meningkat selama uji coba, tetapi kita hanya mengamati dua pagi."
        },
        {
          "who": "nara",
          "en": "That suggests interest, although the sample is limited.",
          "id": "Itu mengisyaratkan minat, meskipun sampelnya terbatas."
        },
        {
          "who": "lumi",
          "en": "Could we say the new hours benefit everyone?",
          "id": "Bisakah kita mengatakan jam baru bermanfaat bagi semua orang?"
        },
        {
          "who": "bimo",
          "en": "Not yet. We have not asked the students who could not attend.",
          "id": "Belum. Kita belum bertanya kepada murid yang tidak bisa hadir."
        },
        {
          "who": "nara",
          "en": "Would you mind drafting a short survey?",
          "id": "Apakah kamu berkenan menyusun survei singkat?"
        },
        {
          "who": "lumi",
          "en": "Of course. I will include an open question about barriers.",
          "id": "Tentu. Aku akan menyertakan pertanyaan terbuka tentang hambatan."
        }
      ],
      "questions": [
        {
          "prompt": "Mengapa belum boleh mengatakan everyone benefits?",
          "options": [
            "Karena semua data salah",
            "Karena murid yang tidak hadir belum ditanya",
            "Karena survei selalu dilarang"
          ],
          "answer": 1,
          "why": "Data awal tidak mencakup pengalaman murid yang tidak bisa hadir."
        },
        {
          "prompt": "Langkah lanjutan apa yang disepakati?",
          "options": [
            "Mengabaikan kehadiran",
            "Menutup uji coba tanpa evaluasi",
            "Menyusun survei tentang hambatan"
          ],
          "answer": 2,
          "why": "Lumi akan membuat survei dengan pertanyaan terbuka tentang hambatan."
        }
      ]
    },
    {
      "id": "two-reports",
      "level": "legend",
      "title": "Dua laporan, satu pertanyaan",
      "setting": "Nara dan Bimo menafsirkan temuan yang tampak berbeda.",
      "focus": "Bedakan ukuran hasil dan susun sintesis.",
      "lines": [
        {
          "who": "nara",
          "en": "One report praises faster reading; another warns of weaker recall.",
          "id": "Satu laporan memuji membaca lebih cepat; yang lain memperingatkan ingatan yang lebih lemah."
        },
        {
          "who": "bimo",
          "en": "They may be describing different outcomes rather than contradicting each other.",
          "id": "Mereka mungkin menggambarkan hasil berbeda, bukan saling bertentangan."
        },
        {
          "who": "lumi",
          "en": "So speed is not the whole story.",
          "id": "Jadi, kecepatan bukan keseluruhan cerita."
        },
        {
          "who": "nara",
          "en": "Exactly. We should compare the tasks, participants, and definitions of success.",
          "id": "Tepat. Kita perlu membandingkan tugas, peserta, dan definisi keberhasilan."
        },
        {
          "who": "bimo",
          "en": "Taken together, the findings justify a trial measuring both speed and understanding.",
          "id": "Jika dipertimbangkan bersama, temuan itu mendukung uji coba yang mengukur kecepatan dan pemahaman."
        },
        {
          "who": "lumi",
          "en": "And our conclusion should state what remains uncertain.",
          "id": "Dan kesimpulan kita perlu menyebutkan apa yang masih belum pasti."
        }
      ],
      "questions": [
        {
          "prompt": "Apa sintesis yang didukung percakapan?",
          "options": [
            "Kecepatan selalu lebih penting",
            "Kedua laporan pasti palsu",
            "Uji kedua hasil: kecepatan dan pemahaman"
          ],
          "answer": 2,
          "why": "Bimo menyarankan trial measuring both speed and understanding."
        },
        {
          "prompt": "Not the whole story berarti ...",
          "options": [
            "Belum memberi gambaran lengkap",
            "Tidak ada cerita tertulis",
            "Semua fakta harus dibuang"
          ],
          "answer": 0,
          "why": "Ungkapan ini menyatakan bahwa satu ukuran saja belum mencukupi."
        }
      ]
    }
  ],
  "stories": [
    {
      "id": "little-lantern",
      "level": "amateur",
      "title": "The Little Lantern",
      "subtitle": "Lentera kecil di jalan pulang",
      "paragraphs": [
        {
          "en": "Lumi has a little lantern. It is green. Nara has a big bag.",
          "id": "Lumi punya lentera kecil. Warnanya hijau. Nara punya tas besar."
        },
        {
          "en": "The path is dark. “Can you help me?” Nara asks. “Yes,” says Lumi. “Come with me.”",
          "id": "Jalannya gelap. “Bisakah kamu membantuku?” tanya Nara. “Ya,” kata Lumi. “Ikutlah denganku.”"
        },
        {
          "en": "They walk home together. “Your lantern is small, but your help is big,” says Nara. Lumi smiles.",
          "id": "Mereka berjalan pulang bersama. “Lenteramu kecil, tetapi bantuanmu besar,” kata Nara. Lumi tersenyum."
        }
      ],
      "vocabulary": [
        [
          "lantern",
          "lentera"
        ],
        [
          "path",
          "jalan setapak"
        ],
        [
          "together",
          "bersama"
        ]
      ],
      "moral": "Bantuan kecil tetap berarti bagi seseorang.",
      "questions": [
        {
          "prompt": "Apa warna lentera Lumi?",
          "options": [
            "Hijau",
            "Biru",
            "Merah"
          ],
          "answer": 0,
          "why": "Teks mengatakan It is green."
        },
        {
          "prompt": "Mengapa Nara meminta bantuan?",
          "options": [
            "Tasnya kosong",
            "Jalannya gelap",
            "Ia mencari warna"
          ],
          "answer": 1,
          "why": "Kalimat The path is dark menjelaskan kesulitannya."
        },
        {
          "prompt": "Apa pesan cerita ini?",
          "options": [
            "Hanya benda besar yang berguna",
            "Jangan membantu teman",
            "Bantuan kecil bisa berarti besar"
          ],
          "answer": 2,
          "why": "Lentera kecil Lumi membantu Nara pulang dengan aman."
        }
      ]
    },
    {
      "id": "patient-seed",
      "level": "rookie",
      "title": "The Patient Seed",
      "subtitle": "Benih yang tidak terburu-buru",
      "paragraphs": [
        {
          "en": "Every morning, Bimo watered a seed beside the library. He checked the soil and waited. For six days, he saw nothing new.",
          "id": "Setiap pagi, Bimo menyirami benih di samping perpustakaan. Ia memeriksa tanah dan menunggu. Selama enam hari, ia tidak melihat perubahan."
        },
        {
          "en": "On the seventh morning, Lumi came with a spoon. “Shall we dig it up?” he asked. Bimo shook his head. “It is growing where we cannot see.”",
          "id": "Pada pagi ketujuh, Lumi datang membawa sendok. “Bagaimana kalau kita gali?” tanyanya. Bimo menggeleng. “Ia tumbuh di tempat yang tidak bisa kita lihat.”"
        },
        {
          "en": "The next week, a small shoot appeared. Lumi put the spoon away and brought water instead. Some progress happens quietly.",
          "id": "Minggu berikutnya, tunas kecil muncul. Lumi menyimpan sendok dan membawa air sebagai gantinya. Sebagian kemajuan terjadi dalam diam."
        }
      ],
      "vocabulary": [
        [
          "seed",
          "benih"
        ],
        [
          "soil",
          "tanah"
        ],
        [
          "shoot",
          "tunas"
        ]
      ],
      "moral": "Konsistensi dan kesabaran memberi ruang untuk tumbuh.",
      "questions": [
        {
          "prompt": "Apa yang Bimo lakukan setiap pagi?",
          "options": [
            "Menggali benih",
            "Menyirami benih",
            "Mengecat perpustakaan"
          ],
          "answer": 1,
          "why": "Bimo watered a seed every morning."
        },
        {
          "prompt": "Mengapa Bimo menolak menggali?",
          "options": [
            "Ia memahami pertumbuhan bisa belum terlihat",
            "Ia tidak suka Lumi",
            "Tidak ada benih"
          ],
          "answer": 0,
          "why": "Bimo mengatakan benih sedang tumbuh di tempat yang tidak terlihat."
        },
        {
          "prompt": "Apa perubahan sikap Lumi di akhir?",
          "options": [
            "Ia meninggalkan semua tanaman",
            "Ia menggali lebih cepat",
            "Ia memilih merawat dan menunggu"
          ],
          "answer": 2,
          "why": "Ia mengganti sendok dengan air untuk membantu pertumbuhan."
        }
      ]
    },
    {
      "id": "bridge-of-leaves",
      "level": "explorer",
      "title": "The Bridge of Leaves",
      "subtitle": "Jembatan yang dibuat bersama",
      "paragraphs": [
        {
          "en": "Nara had never crossed the stream alone. After a storm, the old crossing disappeared. She wanted to deliver a book, but the water looked too deep.",
          "id": "Nara belum pernah menyeberangi sungai kecil sendirian. Setelah badai, penyeberangan lama hilang. Ia ingin mengantar buku, tetapi airnya tampak terlalu dalam."
        },
        {
          "en": "“I will help,” said Lumi. He gathered leaves, while Bimo found fallen branches. They did not step into the water. Instead, they built a small model on dry ground and asked the village carpenter for advice.",
          "id": "“Aku akan membantu,” kata Lumi. Ia mengumpulkan daun, sementara Bimo menemukan ranting yang jatuh. Mereka tidak masuk ke air. Mereka membuat model kecil di tanah kering dan meminta saran tukang kayu desa."
        },
        {
          "en": "The carpenter helped the village build a safe bridge. Nara delivered the book a day later. Although the journey took longer, asking for help had brought everyone home safely.",
          "id": "Tukang kayu membantu warga membangun jembatan yang aman. Nara mengantar buku sehari kemudian. Meskipun perjalanannya lebih lama, meminta bantuan membuat semua pulang dengan selamat."
        }
      ],
      "vocabulary": [
        [
          "stream",
          "sungai kecil"
        ],
        [
          "branches",
          "ranting"
        ],
        [
          "advice",
          "saran"
        ]
      ],
      "moral": "Kerja sama juga berarti mengetahui kapan harus meminta bantuan.",
      "questions": [
        {
          "prompt": "Mengapa Nara tidak langsung menyeberang?",
          "options": [
            "Ia tidak punya buku",
            "Airnya tampak terlalu dalam",
            "Ia ingin berenang"
          ],
          "answer": 1,
          "why": "Nara melihat air yang tampak terlalu dalam setelah badai."
        },
        {
          "prompt": "Di mana mereka membuat model?",
          "options": [
            "Di tanah kering",
            "Di tengah arus",
            "Di atas awan"
          ],
          "answer": 0,
          "why": "Teks menyebut on dry ground, sebelum meminta saran ahli."
        },
        {
          "prompt": "Although di akhir menekankan ...",
          "options": [
            "Alasan buku hilang",
            "Jumlah ranting",
            "Pertentangan antara waktu lebih lama dan hasil yang aman"
          ],
          "answer": 2,
          "why": "Perjalanan lebih lambat, tetapi pilihan itu menjaga keselamatan."
        }
      ]
    },
    {
      "id": "borrowed-wind",
      "level": "expert",
      "title": "The Borrowed Wind",
      "subtitle": "Kincir yang berhenti berputar",
      "paragraphs": [
        {
          "en": "A village mill was powered by the wind. One day, a merchant offered a bottle of “endless wind”. If the villagers bought it, he promised, they would never wait for the weather again.",
          "id": "Kincir desa digerakkan oleh angin. Suatu hari, pedagang menawarkan botol berisi “angin tanpa akhir”. Ia berjanji, jika warga membelinya, mereka tak perlu menunggu cuaca lagi."
        },
        {
          "en": "Nara asked how the bottle had been tested. The merchant pointed to a spinning ribbon but shared no measurements. Bimo suggested comparing the bottle with an ordinary fan under the same conditions.",
          "id": "Nara bertanya bagaimana botol itu diuji. Pedagang menunjuk pita yang berputar, tetapi tidak memberikan pengukuran. Bimo mengusulkan perbandingan dengan kipas biasa dalam kondisi yang sama."
        },
        {
          "en": "During the test, both ribbons moved only while the merchant blew across them. The villagers kept their savings and repaired the mill. A question had done what a promise could not: reveal the missing evidence.",
          "id": "Dalam pengujian, kedua pita hanya bergerak saat pedagang meniupnya. Warga menyimpan tabungan dan memperbaiki kincir. Sebuah pertanyaan melakukan hal yang tak dapat dilakukan janji: mengungkap bukti yang belum ada."
        }
      ],
      "vocabulary": [
        [
          "mill",
          "kincir penggilingan"
        ],
        [
          "measurements",
          "pengukuran"
        ],
        [
          "evidence",
          "bukti"
        ]
      ],
      "moral": "Janji menarik perlu diperiksa dengan pengujian yang adil.",
      "questions": [
        {
          "prompt": "Apa yang menggerakkan kedua pita saat pengujian?",
          "options": [
            "Angin tanpa akhir",
            "Tiupan pedagang",
            "Perbaikan kincir"
          ],
          "answer": 1,
          "why": "Keduanya hanya bergerak while the merchant blew across them."
        },
        {
          "prompt": "Mengapa memakai kondisi perbandingan yang sama?",
          "options": [
            "Agar pengujian lebih adil",
            "Agar hasil pasti mendukung penjual",
            "Untuk menghindari semua pertanyaan"
          ],
          "answer": 0,
          "why": "Kondisi yang sebanding membantu menilai klaim, bukan faktor lain."
        },
        {
          "prompt": "The mill was powered adalah contoh ...",
          "options": [
            "Pertanyaan langsung",
            "Present continuous",
            "Passive voice"
          ],
          "answer": 2,
          "why": "Was + powered menempatkan kincir sebagai penerima tindakan."
        }
      ]
    },
    {
      "id": "mirror-market",
      "level": "master",
      "title": "The Mirror Market",
      "subtitle": "Cermin yang hanya memantulkan pujian",
      "paragraphs": [
        {
          "en": "In the Mirror Market, every stall sold a reflection that agreed with its owner. Lumi found this comforting: his reflection called every plan brilliant. Nara wondered whether comfort and good advice were necessarily the same.",
          "id": "Di Pasar Cermin, setiap kios menjual pantulan yang selalu setuju dengan pemiliknya. Lumi merasa nyaman: pantulannya menyebut setiap rencana cemerlang. Nara bertanya-tanya apakah kenyamanan dan saran yang baik selalu sama."
        },
        {
          "en": "When Lumi proposed a roof made entirely of paper, his mirror applauded. Bimo raised a concern about rain. “Your idea is creative,” he said, “but the material may not survive a storm. Could we test a small piece first?”",
          "id": "Ketika Lumi mengusulkan atap yang seluruhnya dari kertas, cerminnya bertepuk tangan. Bimo mengkhawatirkan hujan. “Idemu kreatif,” katanya, “tetapi bahannya mungkin tidak tahan badai. Bisakah kita menguji potongan kecil dahulu?”"
        },
        {
          "en": "The paper softened in water. Lumi kept the drawing but changed the material. He left the mirror at the market. For the first time, disagreement had felt less like rejection and more like a door opening.",
          "id": "Kertas melunak dalam air. Lumi menyimpan gambar, tetapi mengganti bahannya. Ia meninggalkan cermin di pasar. Untuk pertama kali, perbedaan pendapat terasa bukan sebagai penolakan, melainkan pintu yang terbuka."
        }
      ],
      "vocabulary": [
        [
          "reflection",
          "pantulan"
        ],
        [
          "applauded",
          "bertepuk tangan"
        ],
        [
          "rejection",
          "penolakan"
        ]
      ],
      "moral": "Teman yang baik dapat berbeda pendapat sambil tetap menghargaimu.",
      "questions": [
        {
          "prompt": "Bagaimana Bimo menyampaikan keberatan?",
          "options": [
            "Mengejek Lumi",
            "Mengakui kreativitas, menyebut risiko, lalu menyarankan tes",
            "Menyembunyikan hasil tes"
          ],
          "answer": 1,
          "why": "Bimo memisahkan penghargaan terhadap ide dari penilaian terhadap bahan."
        },
        {
          "prompt": "Mengapa may not lebih tepat daripada pasti gagal sebelum tes?",
          "options": [
            "Karena hasilnya belum dipastikan",
            "Karena semua kertas tahan air",
            "Karena grammar tidak penting"
          ],
          "answer": 0,
          "why": "May membatasi klaim ketika bukti uji belum tersedia."
        },
        {
          "prompt": "Metafora a door opening menyiratkan ...",
          "options": [
            "Rumahnya tidak berpintu",
            "Pasarnya tutup",
            "Keberatan membuka kemungkinan perbaikan"
          ],
          "answer": 2,
          "why": "Lumi melihat perbedaan pendapat sebagai peluang belajar."
        }
      ]
    },
    {
      "id": "map-with-blank",
      "level": "legend",
      "title": "The Map with a Blank Space",
      "subtitle": "Peta yang berani menyisakan ruang kosong",
      "paragraphs": [
        {
          "en": "The royal mapmaker left a pale square at the centre of her finest map. The court called it a flaw. “A complete map,” the minister insisted, “must contain no uncertainty.” Nara noticed that the surrounding rivers had been drawn from travellers who disagreed.",
          "id": "Pembuat peta kerajaan menyisakan persegi pucat di tengah peta terbaiknya. Istana menyebutnya cacat. “Peta yang lengkap,” desak menteri, “tak boleh memuat ketidakpastian.” Nara menyadari sungai di sekitarnya digambar dari kisah para pelancong yang berbeda pendapat."
        },
        {
          "en": "One traveller described a broad river in spring; another remembered a dry channel in summer. Bimo suggested that both might be accurate within their own conditions. The blank square did not conceal a lack of effort; it recorded the boundary of what was known.",
          "id": "Satu pelancong menggambarkan sungai lebar pada musim semi; yang lain mengingat alur kering saat musim panas. Bimo mengusulkan bahwa keduanya mungkin akurat dalam kondisi masing-masing. Persegi kosong itu bukan menyembunyikan kurangnya usaha, melainkan mencatat batas pengetahuan."
        },
        {
          "en": "Rather than invent a confident line, the mapmaker added the dates of the accounts and planned another survey. The minister still disliked the empty space. Yet the travellers trusted the map more: it told them where certainty ended and careful attention should begin.",
          "id": "Alih-alih menciptakan garis yang tampak pasti, pembuat peta menambahkan tanggal kisah dan merencanakan survei berikutnya. Menteri tetap tak menyukai ruang kosong itu. Namun, para pelancong lebih mempercayai peta: peta menunjukkan tempat kepastian berakhir dan kehati-hatian perlu dimulai."
        }
      ],
      "vocabulary": [
        [
          "account",
          "kisah / laporan"
        ],
        [
          "channel",
          "alur sungai"
        ],
        [
          "survey",
          "survei / pemetaan"
        ]
      ],
      "moral": "Menyatakan batas pengetahuan dapat membuat informasi lebih dapat dipercaya.",
      "questions": [
        {
          "prompt": "Apa penjelasan paling kuat untuk laporan sungai yang berbeda?",
          "options": [
            "Salah satunya pasti berbohong",
            "Musim yang berbeda dapat menghasilkan keadaan berbeda",
            "Semua peta tidak berguna"
          ],
          "answer": 1,
          "why": "Teks secara eksplisit membandingkan musim semi dan musim panas."
        },
        {
          "prompt": "Ruang kosong terutama melambangkan ...",
          "options": [
            "Batas pengetahuan yang diakui",
            "Kemalasan yang telah terbukti",
            "Daerah yang pasti tidak ada"
          ],
          "answer": 0,
          "why": "Peta menandai wilayah yang belum cukup diketahui, bukan mengarang kepastian."
        },
        {
          "prompt": "Tindakan mana menunjukkan sintesis yang bertanggung jawab?",
          "options": [
            "Menghapus semua laporan",
            "Menggambar satu garis tanpa bukti",
            "Mencatat tanggal laporan dan merencanakan survei"
          ],
          "answer": 2,
          "why": "Langkah itu menghubungkan konteks sumber dan mengumpulkan bukti tambahan."
        }
      ]
    }
  ]
};
for(const stage of curriculum.stages){const rank=data.levels.find(r=>r.id===stage.level);rank.name+=' · '+stage.stage;rank.tag=stage.tag;rank.description=stage.tag+'. Pilih sesuai bekalmu; jenjang ini panduan belajar, bukan sertifikasi atau pengganti kurikulum sekolah.';}
data.lessons=data.levels.flatMap(rank=>[...data.lessons.filter(l=>l.level===rank.id),...curriculum.lessons.filter(l=>l.level===rank.id)]);
data.stories.push(...fables.stories);
return data;
});
