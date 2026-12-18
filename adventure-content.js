/* Original Pijarumi learning material. Rank names describe this practice path, not a proficiency certificate. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PijarumiAdventureContent=factory();})(typeof globalThis!=='undefined'?globalThis:this,()=>('use strict',
{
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
    }
  ],
  "dialogues": [],
  "stories": []
}
));
