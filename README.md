TIC.TAC.TOE 
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
URL : tictactoe-nathanael.vercel.app

tic.tac.toe adalah sebuah web permainan tictactoe sederhana melawan komputer yang saya buat memilliki 2 tingkat kesulitan yaitu easy dan hard 
yang saya buat untuk menjlankan program permainan tic tac toe. web itu sendiri terdiri dari 3 file :
- index.html
- script.js
- style.css

masing masing file memiliki fungsinya sendiri dalam membangun web permainan tersebut. fungsi dari masing-masing dari tiap file adalah : 
- index.html : file ini berfungsi sebagai konstruksi atau kerangka utama dari tampilan web yang ada sekarang semua element, tulisan, dan button pertama kali dilakukan inisiasi dan
               perancangan letak pembagian dilakukan pada file index.html. pada index.html setiap component yang digunakand pada web diberi class dan idnya sehingga dapat dilakukan
               styling pada file style.css.
- style.css : file ini merupakan inti untuk tampilan yang dilihat pada aplikasinya sekarang. semua styling yang dilkukan semua pembentukan button berbentuk keycaps dan layar berwarna
              hijau dilakukan disini. penggunaan class pada index.html digunakan agar style css dapat mengenali style apa yang digunakan pada kompenen tersebut.
- script.js : file ini merupakan file yang menjadi penggerak webnya pada file ini dilakukan insiasi fungsi yang akan dilakukan oleh button yang ada pada index.html dan sudah di styling
              oleh style.css. pada file ini juga perhitungan score, pengecekan board, update score board, cell click oleh user dan gerakan computer.


algoritma yang digunakan pada computer sebagai lawan : 
- minimax yang digunakan padd bot Hard dikarenakan minimax dapat melakukan pemilihan dan mengambil keputusan dengan sangat baik. algoritma minimax bekerja dengan cara recursive yang memanggil
dirinya berkali-kali untuk membuat game tree dan memprediksi penempatan pemain dan mengecek setiap langkahnya dengan memberikan skor pada saat player menang pada move tersebut move tersebut
akan diberikan score -10, pada saat hasil tersebut draw dia akan memberikan score 0, dan pada saat computer menang pada rangkaian move tersebut dia akan memberikan score 10. perjalan spesifik
yang terjadi adalah saat function getHadMove() terpanggil dia pertama akan mengecek kondisi currentBoard lalu current Board akan dicek apakah currentBoard index[i] memiliki status maximiszing
pada saat status maximizing true index tersebut berarti merupakan giliran computer mensimulasikan computer move dan melihat score yang dia dapat lalu dia akan merubah status maximizing sebagai
false dan functiontersebut akan memasukannya kepada else diana menanadkan komputer akan bergerak untuk memprediksi user move lalu menghitung score pada move tersebut dan dia akan set status
maximizing sebagai ture lalu memanggil fungsi diri sendiri dan akan terus berulang hingga game tree selesai 
- random placing digunakan sebagai algoritma pada bot easy. algortima ini melakukan pengecekan array dan melihat array yang kosong dengan index yang dihasilkan dari fungsi Math.rand().
algoritma ini membuat bot sangat tidak bisa ditebak namun bisa dengan sangat mudah kita antisipasi dan user tidak perlu takut dengan gerakan berikutnya karena ada kemungkinan dengan
random algorithm ini bot gagal mengantisipasi gerakan kita 
