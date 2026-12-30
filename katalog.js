/* ============================================================
   KATALOG PRODUK
   Satu baris = satu item:   nama item = harga
   Baris yang diawali # adalah judul kelompok.
   item kosong = produk tampil dengan tanda "Kosong".

   kolom : isian akun, ditulis 'jenis|kode|label|contoh'
           jenis: angka, teks, hp, meter, riot, pilih (contoh diisi pilihan, dipisah koma)
           tanpa kolom = voucher, pembeli mengisi nomor WhatsApp penerima kode
   foto  : opsional, nama file gambar milikmu, contoh: 'ml.jpg'
   Harga per 30 Desember 2026.
   ============================================================ */

const DIPROFIL = 'ID ada di halaman profil di dalam game.';
const HP = ['hp|hp|Nomor HP|081234567890'];

const KATALOG = [
{id:'ml', nama:'Mobile Legends ID', oleh:'Region Indonesia', jenis:'Games', motif:'gem', warna:'ice',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Buka profil di dalam game. Angka di dalam kurung adalah Server.', item:`
# Diamonds
5 Diamonds = 1752
10 Diamonds (9 + 1 bonus) = 3463
12 Diamonds (11 + 1 bonus) = 4027
19 Diamonds (17 + 2 bonus) = 6309
28 Diamonds (25 + 3 bonus) = 9185
33 Diamonds (30 + 3 bonus) = 10913
44 Diamonds (40 + 4 bonus) = 13745
59 Diamonds (53 + 6 bonus) = 18412
70 Diamonds (63 + 7 bonus) = 22433
85 Diamonds (77 + 8 bonus) = 26319
100 Diamonds (91 + 9 bonus) = 31516
110 Diamonds (100 + 10 bonus) = 34974
113 Diamonds (102 + 11 bonus) = 35514
148 Diamonds (134 + 14 bonus) = 46406
170 Diamonds (154 + 16 bonus) = 52641
222 Diamonds (200 + 22 bonus) = 69439
240 Diamonds (217 + 23 bonus) = 75333
277 Diamonds (250 + 27 bonus) = 86412
284 Diamonds (257 + 27 bonus) = 89067
296 Diamonds (256 + 40 bonus) = 91921
300 Diamonds (260 + 40 bonus) = 93464
344 Diamonds (300 + 44 bonus) = 107943
370 Diamonds (333 + 37 bonus) = 116156
408 Diamonds (367 + 41 bonus) = 126532
453 Diamonds (407 + 46 bonus) = 140740
514 Diamonds (461 + 53 bonus) = 160556
568 Diamonds (503 + 65 bonus) = 172147
600 Diamonds (532 + 68 bonus) = 183054
716 Diamonds (637 + 79 bonus) = 218491
875 Diamonds (774 + 101 bonus) = 264426
938 Diamonds (836 + 102 bonus) = 284463
1050 Diamonds (928 + 122 bonus) = 318769
1220 Diamonds (1075 + 145 bonus) = 370573
1443 Diamonds (1277 + 166 bonus) = 436545
2010 Diamonds (1708 + 302 bonus) = 575048
2625 Diamonds (2253 + 372 bonus) = 762648
3453 Diamonds (2985 + 468 bonus) = 1011565
4020 Diamonds (3416 + 604 bonus) = 1150068
4830 Diamonds (4003 + 827 bonus) = 1378859
6840 Diamonds (5711 + 1129 bonus) = 1953879
8040 Diamonds (6832 + 1208 bonus) = 2300107
9660 Diamonds (8006 + 1654 bonus) = 2757691
10050 Diamonds (8540 + 1510 bonus) = 2875127
# Weekly dan Monthly
Weekly Elite Bundle = 17433
Weekly Diamond Pass = 33103
Weekly Diamond Pass 2x = 66178
Monthly Epic Bundle = 86680
Weekly Diamond Pass 3x = 99253
Weekly Diamond Pass 4x = 132328
Weekly Diamond Pass 5x = 165403`},

{id:'ff', nama:'Free Fire', oleh:'Garena', jenis:'Games', motif:'gem', warna:'gold',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
# Diamonds
5 Diamonds = 938
10 Diamonds = 1770
50 Diamonds = 6998
70 Diamonds = 9620
100 Diamonds = 13856
140 Diamonds = 19240
210 Diamonds = 29538
280 Diamonds = 38483
355 Diamonds = 48097
425 Diamonds = 57728
500 Diamonds = 68215
720 Diamonds = 96166
1000 Diamonds = 134621
1075 Diamonds = 144290
1440 Diamonds = 192359
2180 Diamonds = 291938
7290 Diamonds = 961408
# Membership
Level Up Pass = 9928
Membership Mingguan = 30807
BP Card = 46196
Membership Bulanan = 92367`},

{id:'pubgm', nama:'PUBG Mobile', oleh:'Tencent Games', jenis:'Games', motif:'aim', warna:'steel',
 kolom:['angka|uid|Player ID|5123456789'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
60 UC = 18279
325 UC = 91365
660 UC = 182703
1800 UC = 456713
3850 UC = 913398
8100 UC = 1826766`},

{id:'mcgg', nama:'Magic Chess: Go Go', oleh:'Vizta Games', jenis:'Games', motif:'crown', warna:'violet',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Buka profil di dalam game. Angka di dalam kurung adalah Server.', item:`
5 Diamonds = 1722
12 Diamonds = 3742
19 Diamonds = 5779
28 Diamonds = 8494
44 Diamonds = 13592
59 Diamonds = 18006
85 Diamonds = 26153
170 Diamonds = 52310
240 Diamonds = 73699
296 Diamonds = 86939
408 Diamonds = 124623
568 Diamonds = 170795
875 Diamonds = 262797
2010 Diamonds = 579885
4830 Diamonds = 1359021`},

{id:'codm', nama:'Call of Duty Mobile', oleh:'Garena', jenis:'Games', motif:'aim', warna:'green',
 kolom:['teks|uid|Open ID|'], bantuan:'Pakai Open ID, bukan UID.', item:`
31 CP = 4532
63 CP = 9058
128 CP = 18115
321 CP = 45286
645 CP = 90543
1373 CP = 181058
2060 CP = 271574
3564 CP = 452604
7656 CP = 905180`},

{id:'ace', nama:'Ace Racer', oleh:'NetEase', jenis:'Games', motif:'flag', warna:'pink',
 kolom:['teks|uid|ID|','pilih|server|Server|JAPAN_A,JAPAN_B,KOREA_A,KOREA_B,ASIA_A,ASIA_B,NORTH AMERICA_A,NORTH AMERICA_B,EUROPE_A,EUROPE_B'], bantuan:DIPROFIL, item:``},

{id:'rom', nama:'Ragnarok M: Eternal Love', oleh:'Gravity', jenis:'Games', motif:'sword', warna:'blue',
 kolom:['teks|uid|ID|','pilih|server|Server|Eternal Love,Midnight Party,Memory of Faith,Valhalla Glory,Port City'], bantuan:DIPROFIL, item:``},

{id:'aov', nama:'Arena of Valor', oleh:'Garena', jenis:'Games', motif:'sword', warna:'red',
 kolom:['teks|uid|Open ID|'], bantuan:'Pakai Open ID akun kamu.', item:`
40 Vouchers = 9984
90 Vouchers = 19965
230 Vouchers = 49914
470 Vouchers = 99799
950 Vouchers = 199570
1430 Vouchers = 299341
2390 Vouchers = 498882
4800 Vouchers = 908269`},

{id:'bs', nama:'Blood Strike', oleh:'NetEase', jenis:'Games', motif:'aim', warna:'red',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
100 Gold = 14430
200 Gold = 28034
300 Gold = 43315
400 Gold = 56076
500 Gold = 72046
800 Gold = 112124
1000 Gold = 144368
2000 Gold = 288658
5000 Gold = 721678`},

{id:'ffmax', nama:'Free Fire MAX', oleh:'Garena', jenis:'Games', motif:'gem', warna:'red',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
# Diamonds
5 Diamonds = 880
10 Diamonds = 1655
50 Diamonds = 6512
70 Diamonds = 8953
100 Diamonds = 13024
210 Diamonds = 26851
280 Diamonds = 35813
355 Diamonds = 44757
425 Diamonds = 53704
500 Diamonds = 63462
720 Diamonds = 89484
1000 Diamonds = 125269
1075 Diamonds = 134213
1440 Diamonds = 178939
2180 Diamonds = 268397
7290 Diamonds = 896217
# Membership
Membership Mingguan = 27137
Membership Bulanan = 81351`},

{id:'hok', nama:'Honor of Kings', oleh:'Tencent Games', jenis:'Games', motif:'crown', warna:'gold',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:DIPROFIL, item:`
16 Tokens = 3436
80 Tokens = 17003
240 Tokens = 51329
400 Tokens = 85638
560 Tokens = 119947
800 Tokens = 175086
1200 Tokens = 257184
2400 Tokens = 514502
4000 Tokens = 857593
8000 Tokens = 1752419`},

{id:'fcm', nama:'FC Mobile', oleh:'EA Sports', jenis:'Games', motif:'ball', warna:'green',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
40 FC Points = 6705
100 FC Points = 16499
520 FC Points = 81434
1070 FC Points = 163871
2200 FC Points = 339047
5750 FC Points = 823332
12000 FC Points = 1647693`},

{id:'sus', nama:'Super Sus', oleh:'PIProductions', jenis:'Games', motif:'star', warna:'violet',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
# Goldstar
100 Goldstar = 12870
310 Goldstar = 37605
520 Goldstar = 62492
1060 Goldstar = 127054
2180 Goldstar = 262044
5600 Goldstar = 670458
# Kartu dan pass
Weekly Card = 14910
Super Pass = 79275
Super Pass Bundle = 141690
Monthly Card = 148463
Super VIP Card = 173462`},

{id:'undawn', nama:'Undawn', oleh:'Garena', jenis:'Games', motif:'aim', warna:'gold',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
80 RC = 14977
250 RC = 44925
450 RC = 74856
Glory Pass Premium = 138577
920 RC = 148687
1850 RC = 298342
2800 RC = 410006
4750 RC = 683933
9600 RC = 1368751`},

{id:'growtopia', nama:'Growtopia', oleh:'Ubisoft Entertainment', jenis:'Games', motif:'cube', warna:'green',
 kolom:['teks|uid|GrowID|'], bantuan:'GrowID adalah nama yang kamu pakai untuk masuk ke game.', item:`
Gem Fountain = 74125
It's Rainin' Gems = 148371
Royal Grow Pass = 148371
Gem Bounty = 445352
1 Year Subscription Token = 742334
Gem Abundance = 742334`},

{id:'msa', nama:'Metal Slug: Awakening', oleh:'VNG', jenis:'Games', motif:'crystal', warna:'red',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
60 Ruby = 13705
310 Ruby = 63628
630 Ruby = 122686
1300 Ruby = 245342
3200 Ruby = 636027
6500 Ruby = 1226598`},

{id:'rtw', nama:'Ragnarok Twilight', oleh:'Gravity Game Vision', jenis:'Games', motif:'sword', warna:'violet',
 kolom:['teks|uid|ID|','teks|server|Server|'], bantuan:DIPROFIL, item:`
35 Big Cat Gem = 81507
70 Big Cat Gem = 163004
180 Big Cat Gem = 419255
360 Big Cat Gem = 839436
680 Big Cat Gem = 1579620
1200 Big Cat Gem = 2797859
3000 Big Cat Gem = 6990282
4000 Big Cat Gem = 9325938`},

{id:'sd', nama:'Speed Drifters', oleh:'Garena', jenis:'Games', motif:'flag', warna:'blue',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
56 Diamonds = 10038
112 Diamonds = 20078
282 Diamonds = 50192
579 Diamonds = 100355
1230 Diamonds = 200683
1845 Diamonds = 301010
3134 Diamonds = 501665
6279 Diamonds = 1003303`},

{id:'mlmy', nama:'Mobile Legends MY', oleh:'Region Malaysia', jenis:'Games', motif:'gem', warna:'violet',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Khusus akun region Malaysia. Angka di dalam kurung pada profil adalah Server.', item:`
# Diamonds
14 Diamonds (13 + 1 bonus) = 5140
28 Diamonds (26 + 2 bonus) = 10280
42 Diamonds (38 + 4 bonus) = 15470
56 Diamonds (51 + 5 bonus) = 20610
70 Diamonds (64 + 6 bonus) = 25653
84 Diamonds (76 + 8 bonus) = 30939
112 Diamonds (102 + 10 bonus) = 41123
140 Diamonds (127 + 13 bonus) = 51258
154 Diamonds (140 + 14 bonus) = 56398
182 Diamonds (165 + 17 bonus) = 66727
210 Diamonds (191 + 19 bonus) = 76911
266 Diamonds (242 + 24 bonus) = 97520
284 Diamonds (254 + 30 bonus) = 102807
298 Diamonds (267 + 31 bonus) = 107948
326 Diamonds (292 + 34 bonus) = 118277
355 Diamonds (317 + 38 bonus) = 128509
397 Diamonds (355 + 42 bonus) = 143979
425 Diamonds (381 + 44 bonus) = 154161
429 Diamonds (383 + 46 bonus) = 154211
495 Diamonds (444 + 51 bonus) = 179767
537 Diamonds (482 + 55 bonus) = 195235
569 Diamonds (510 + 59 bonus) = 205468
611 Diamonds (548 + 63 bonus) = 220937
639 Diamonds (574 + 65 bonus) = 231121
716 Diamonds (633 + 83 bonus) = 257017
784 Diamonds (700 + 84 bonus) = 282719
858 Diamonds (766 + 92 bonus) = 308420
928 Diamonds (830 + 98 bonus) = 334074
1000 Diamonds (887 + 113 bonus) = 359825
1071 Diamonds (950 + 121 bonus) = 356419
1084 Diamonds (940 + 144 bonus) = 384362
1145 Diamonds (1016 + 129 bonus) = 411228
1446 Diamonds (1252 + 194 bonus) = 512580
2162 Diamonds (1885 + 277 bonus) = 769597
2976 Diamonds (2501 + 475 bonus) = 1028069
3692 Diamonds (3134 + 558 bonus) = 1285087
4422 Diamonds (3753 + 669 bonus) = 1540650
5952 Diamonds (5002 + 950 bonus) = 2056139
6381 Diamonds (5385 + 996 bonus) = 2210349
7502 Diamonds (6252 + 1250 bonus) = 2565324
10478 Diamonds (8753 + 1725 bonus) = 3593393
15004 Diamonds (12504 + 2500 bonus) = 5130647
17980 Diamonds (15005 + 2975 bonus) = 6158717
22506 Diamonds (18756 + 3750 bonus) = 7695971
25482 Diamonds (21257 + 4225 bonus) = 8724040
30008 Diamonds (25008 + 5000 bonus) = 10261295
32984 Diamonds (27509 + 5475 bonus) = 11289363
37510 Diamonds (31260 + 6250 bonus) = 12826618
# Pass dan pack
Weekly Elite Pack = 20222
Weekly Diamond Pass = 43937
Weekly Diamond Pass 2x = 87872
Monthly Elite Pack = 100529
Weekly Diamond Pass 3x = 131808
Weekly Diamond Pass 4x = 175743
Twilight Pass = 219354
Weekly Diamond Pass 5x = 219679`},

{id:'mlph', nama:'Mobile Legends PH', oleh:'Region Philippines', jenis:'Games', motif:'gem', warna:'pink',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Khusus akun region Filipina. Angka di dalam kurung pada profil adalah Server.', item:`
# Diamonds
5 Diamonds = 1703
11 Diamonds (10 + 1 bonus) = 3329
22 Diamonds (20 + 2 bonus) = 6657
56 Diamonds (51 + 5 bonus) = 16643
112 Diamonds (102 + 10 bonus) = 33724
223 Diamonds (203 + 20 bonus) = 67448
336 Diamonds (303 + 33 bonus) = 101172
570 Diamonds (504 + 66 bonus) = 168622
1163 Diamonds (1007 + 156 bonus) = 337242
2398 Diamonds (2015 + 383 bonus) = 665651
6042 Diamonds (5035 + 1007 bonus) = 1686215
# Top up pertama
100 Diamonds (50 + 50 bonus) = 16847
300 Diamonds (150 + 150 bonus) = 49914
500 Diamonds (250 + 250 bonus) = 82961
1000 Diamonds (500 + 500 bonus) = 167949
# Pass dan pack
Diamond Pass = 16293
Weekly Elite Pack = 16847
Weekly Diamond Pass = 34213
Monthly Elite Pack = 82961
Twilight Pass = 167949`},

{id:'sm', nama:'Sausage Man', oleh:'XD Entertainment', jenis:'Games', motif:'candy', warna:'pink',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
61 Candies = 13575
186 Candies = 41495
318 Candies = 69415
1378 Candies = 278275
2118 Candies = 415098
3548 Candies = 693527
7108 Candies = 1389984`},

{id:'df', nama:'Delta Force', oleh:'Garena', jenis:'Games', motif:'coin', warna:'green',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
18 Delta Coins = 4636
30 Delta Coins = 7833
60 Delta Coins = 15557
300 Delta Coins = 79298
420 Delta Coins = 113806
680 Delta Coins = 158457
1280 Delta Coins = 312256
1680 Delta Coins = 393731
3280 Delta Coins = 792505
6480 Delta Coins = 1553671
12960 Delta Coins = 3584035
19440 Delta Coins = 5376259`},

{id:'afk', nama:'AFK Journey', oleh:'Farlight', jenis:'Games', motif:'crystal', warna:'gold',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
# Dragon Crystals
21 Dragon Crystals (20 + 1 bonus) = 16470
126 Dragon Crystals (120 + 6 bonus) = 81318
294 Dragon Crystals (280 + 14 bonus) = 163663
588 Dragon Crystals (560 + 28 bonus) = 338648
1554 Dragon Crystals (1480 + 74 bonus) = 822430
3150 Dragon Crystals (3000 + 150 bonus) = 1645890
# Paket
Esperia Monthly Classic Gazette = 81318
Esperia Monthly Premium Gazette = 256302
Growth Bundle = 493046`},

{id:'la', nama:'LifeAfter', oleh:'NetEase', jenis:'Games', motif:'coin', warna:'steel',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
65 Credits = 15870
330 Credits = 74939
558 Credits = 114611
1108 Credits = 234806
2268 Credits = 470199
3468 Credits = 734685
5768 Credits = 1160802
7768 Credits = 1557531`},

{id:'val', nama:'Valorant', oleh:'Riot Games', jenis:'PC game', motif:'aim', warna:'pink',
 kolom:['riot|uid|Riot ID|Nama#TAG'], bantuan:'Tulis Riot ID lengkap dengan tagar di belakangnya.', item:`
475 VP = 57113
950 VP = 114198
1000 VP = 114198
1475 VP = 171284
2000 VP = 228369
2525 VP = 285453
3050 VP = 342539
3650 VP = 396564
4100 VP = 456707
4650 VP = 510735
5350 VP = 569858
5825 VP = 626943
6350 VP = 684028
7400 VP = 798197
8990 VP = 966393
10700 VP = 1139686
11475 VP = 1177403`},

{id:'pb', nama:'Point Blank', oleh:'Zepetto', jenis:'PC game', motif:'aim', warna:'blue',
 kolom:['teks|uid|ID akun|'], bantuan:'Tulis ID yang dipakai untuk masuk ke game, tanpa password.', item:`
1200 PB Cash = 9708
2400 PB Cash = 19747
6000 PB Cash = 48298
12000 PB Cash = 97048
24000 PB Cash = 197382
36000 PB Cash = 296055
60000 PB Cash = 493403`},

{id:'rbx', nama:'Roblox', oleh:'Roblox Corporation', jenis:'Voucher', motif:'card', warna:'steel',
 tukar:'Tukarkan kode di roblox.com/redeem setelah masuk ke akunmu.', item:`
# Gift card
Gift Card Rp50.000 = 53382
Gift Card Rp65.000 = 67409
Gift Card Rp100.000 = 103707
Gift Card Rp200.000 = 207414
Gift Card Rp500.000 = 518532
# Robux
800 Robux = 180184
2000 Robux = 449709
4500 Robux = 999564
10000 Robux = 2030938`},

{id:'gplay', nama:'Google Play', oleh:'Voucher Indonesia', jenis:'Voucher', motif:'card', warna:'green',
 tukar:'Tukarkan kode di Play Store: foto profil, Pembayaran & langganan, Tukarkan kode.', item:`
Rp5.000 = 5402
Rp10.000 = 10803
Rp16.000 = 17285
Rp20.000 = 21605
Rp35.000 = 37809
Rp49.000 = 52933
Rp50.000 = 54014
Rp65.000 = 70649
Rp79.000 = 85339
Rp100.000 = 108024
Rp129.000 = 139352
Rp150.000 = 162038
Rp159.000 = 171759
Rp249.000 = 268981
Rp329.000 = 355400
Rp399.000 = 431017
Rp500.000 = 540122
Rp649.000 = 701077
Rp1.000.000 = 1080243
Rp1.299.000 = 1403234
Rp1.500.000 = 1579007
Rp1.599.000 = 1727307`},

{id:'steam', nama:'Steam Wallet (IDR)', oleh:'Voucher', jenis:'Voucher', motif:'card', warna:'blue',
 tukar:'Tukarkan kode di store.steampowered.com/account/redeemwalletcode.', item:`
Rp6.000 = 6664
Rp8.000 = 8734
Rp12.000 = 13047
Rp45.000 = 48911
Rp60.000 = 65229
Rp90.000 = 97844
Rp120.000 = 130458
Rp250.000 = 272126
Rp400.000 = 435198
Rp600.000 = 652136`},

{id:'psn', nama:'PSN Voucher (Indonesia)', oleh:'PlayStation Store', jenis:'Voucher', motif:'card', warna:'violet',
 tukar:'Khusus akun PSN region Indonesia. Tukarkan kode di PlayStation Store.', item:`
Rp100.000 = 104702
Rp200.000 = 206107
Rp225.000 = 233179
Rp300.000 = 314108
Rp600.000 = 628217
Rp1.000.000 = 1047027
Rp1.500.000 = 1570539`},

{id:'mc', nama:'Minecraft', oleh:'Mojang Studios', jenis:'Voucher', motif:'cube', warna:'gold',
 tukar:'Tukarkan kode di minecraft.net/redeem setelah masuk ke akunmu.', item:`
1720 Minecoins = 217678
Minecraft (PC/Mac) = 411308
3500 Minecoins = 458491`},

{id:'pln', nama:'Token PLN', oleh:'Listrik prabayar', jenis:'PLN', motif:'bolt', warna:'gold',
 kolom:['meter|meter|Nomor meter|12345678901'], bantuan:'11 atau 12 angka, tertulis di meteran listrik.', item:`
Token Rp20.000 = 23184
Token Rp50.000 = 54753
Token Rp200.000 = 212519
Token Rp500.000 = 527184`},

{id:'tsel', nama:'Telkomsel', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'red', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5862
Pulsa 15.000 = 15903
Pulsa 20.000 = 21209
Pulsa 25.000 = 26324
Pulsa 30.000 = 31353
Pulsa 35.000 = 36698
Pulsa 40.000 = 41685
Pulsa 45.000 = 46943
Pulsa 50.000 = 52101
Pulsa 55.000 = 57273
Pulsa 60.000 = 62438
Pulsa 70.000 = 72768
Pulsa 75.000 = 77391
Pulsa 80.000 = 83097
Pulsa 85.000 = 88262
Pulsa 90.000 = 93427
Pulsa 95.000 = 98592
Pulsa 100.000 = 104213
Pulsa 150.000 = 156608
Pulsa 200.000 = 209108
Pulsa 300.000 = 313315
Pulsa 500.000 = 522265
# Data TikTok
Ketengan TikTok 1 GB 1 hari = 7272
Ketengan TikTok 1 GB 3 hari = 10695
Ketengan TikTok 2 GB 3 hari = 16827
Ketengan TikTok 3 GB 7 hari = 27668
Ketengan TikTok 5 GB 30 hari = 40137
Ketengan TikTok 10 GB 30 hari = 65494
# Data WhatsApp
Internet WhatsApp 1 GB 1 hari = 8353
Internet WhatsApp 2 GB 3 hari = 16827
Internet WhatsApp 1 GB 7 hari = 20607
Internet WhatsApp 2 GB 7 hari = 22759
Internet WhatsApp 5 GB 30 hari = 40137
# Data Mini
Data Mini 1 GB 1 hari = 9114
Data Mini 3 GB 1 hari = 10527
Data Mini 1 GB 3 hari = 11981
Data Mini 2 GB 3 hari = 13572
Data Mini 5 GB 7 hari = 26718
Data Mini 5 GB 3 hari = 48117
Data Mini 10 GB 7 hari = 67221
# Data Malam
Data Malam 5 GB 7 hari = 15262
# Data Flash
Data Flash 1 GB 30 hari = 18701
Data Flash 2 GB 30 hari = 35517
Data Flash 3 GB 30 hari = 40504
Data Flash 7 GB 30 hari = 45807
Data Flash 4 GB 30 hari = 56097
Data Flash 5 GB 30 hari = 66597
Data Flash 6 GB 30 hari = 72372
Data Flash 8 GB 30 hari = 77097
Data Flash 10 GB 30 hari = 94947
Data Flash 15 GB 30 hari = 97545
Data Flash 25 GB 30 hari = 144795
Data Flash 50 GB 30 hari = 178395
Data Flash 75 GB 30 hari = 202068
Data Flash 100 GB 30 hari = 239322
# Data Game
GamesMAX Unlimited Play Silver Free Fire = 25893
GamesMAX Unlimited Play Silver Mobile Legends = 26156`},

{id:'axis', nama:'Axis', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'violet', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6562
Pulsa 10.000 = 11812
Pulsa 15.000 = 16191
Pulsa 25.000 = 26681
Pulsa 30.000 = 31947
Pulsa 40.000 = 42441
Pulsa 50.000 = 52946
Pulsa 100.000 = 105209
Pulsa 150.000 = 158052
Pulsa 200.000 = 210552
Pulsa 300.000 = 315552
Pulsa 500.000 = 525552
# Data
Data 500 MB 30 hari = 6762
Data Mini 1 GB 5 hari = 13603
Data 5 GB 30 hari = 40399
Data 12 GB 30 hari = 53262`},

{id:'xl', nama:'XL', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'blue', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6562
Pulsa 10.000 = 11812
Pulsa 15.000 = 16186
Pulsa 25.000 = 26681
Pulsa 30.000 = 31947
Pulsa 40.000 = 42441
Pulsa 50.000 = 52946
Pulsa 60.000 = 63441
Pulsa 70.000 = 73941
Pulsa 80.000 = 84441
Pulsa 90.000 = 94941
Pulsa 100.000 = 105209
Pulsa 150.000 = 158052
Pulsa 200.000 = 210552
Pulsa 300.000 = 315552
Pulsa 500.000 = 525552
# Data
Data 1 GB 30 hari = 8663
Data 2 GB 30 hari = 15152
Data 3 GB 30 hari = 22654
Data 4 GB 30 hari = 30004
Data 5 GB 30 hari = 37323
Data 6 GB 30 hari = 50899
Data 7 GB 30 hari = 59299
Data 8 GB 30 hari = 67699
Data 9 GB 30 hari = 76099
Data 10 GB 30 hari = 84499
Data 30 GB 30 hari = 105447`},

{id:'isat', nama:'Indosat', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'gold', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5655
Pulsa 10.000 = 12458
Pulsa 15.000 = 16932
Pulsa 20.000 = 22334
Pulsa 25.000 = 27563
Pulsa 30.000 = 32645
Pulsa 40.000 = 42347
Pulsa 50.000 = 52689
Pulsa 60.000 = 63032
Pulsa 70.000 = 73374
Pulsa 80.000 = 83717
Pulsa 90.000 = 94159
Pulsa 100.000 = 101772
Pulsa 150.000 = 156345
Pulsa 200.000 = 208058
Pulsa 250.000 = 259891
Pulsa 300.000 = 311604
Pulsa 400.000 = 415029
Pulsa 500.000 = 518737
# Data 30 hari
Data 1 GB 30 hari = 7343
Data 2 GB 30 hari = 19856
Data 3 GB 30 hari = 18438
Data 4 GB 30 hari = 23977
Data 5 GB 30 hari = 29899
Data 6 GB 30 hari = 43161
Data 7 GB 30 hari = 42678
Data 8 GB 30 hari = 47581
Data 9 GB 30 hari = 53472
Data 10 GB 30 hari = 59352
Data 30 GB 30 hari = 191547
# Freedom Internet 28 hari
Freedom Internet 3 GB = 32298
Freedom Internet 5,5 GB = 34493
Freedom Internet 10 GB = 40635
Freedom Internet 16 GB = 61320
Freedom Internet 18 GB = 74708
Freedom Internet 25 GB = 90363
Freedom Internet 42 GB = 121905
Freedom Internet Sensasi 100 GB = 125922`},

{id:'sf', nama:'Smartfren', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'pink', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5646
Pulsa 10.000 = 10881
Pulsa 15.000 = 16134
Pulsa 20.000 = 21363
Pulsa 25.000 = 26581
Pulsa 30.000 = 31847
Pulsa 35.000 = 37002
Pulsa 40.000 = 42252
Pulsa 45.000 = 47502
Pulsa 50.000 = 52752
Pulsa 55.000 = 57997
Pulsa 60.000 = 63247
Pulsa 65.000 = 68492
Pulsa 70.000 = 73642
Pulsa 75.000 = 78892
Pulsa 80.000 = 84142
Pulsa 85.000 = 89382
Pulsa 90.000 = 94605
Pulsa 95.000 = 99787
Pulsa 100.000 = 105027
Pulsa 150.000 = 158020
Pulsa 200.000 = 210520
Pulsa 300.000 = 315520
Pulsa 500.000 = 525520
# Data volume
Data YouTube 10 GB 7 hari = 18281
Volume 6 GB 7 hari = 18459
Volume 11 GB 30 hari = 37853
Volume 20.000 = 35973
Volume 30.000 = 43812
Volume 60.000 = 72372
Volume 100.000 = 112639
# Unlimited harian
Unlimited 1 GB per hari, 7 hari = 21420
Unlimited 1 GB per hari, 14 hari = 40242
Unlimited 700 MB per hari, 28 hari = 68382
Unlimited 2 GB per hari, 28 hari = 95314
Unlimited 3 GB per hari, 28 hari = 126998`},

{id:'tri', nama:'Tri', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'steel', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6531
Pulsa 10.000 = 11724
Pulsa 15.000 = 16848
Pulsa 20.000 = 21945
Pulsa 25.000 = 27117
Pulsa 30.000 = 32356
Pulsa 40.000 = 41796
Pulsa 50.000 = 51891
Pulsa 60.000 = 62187
Pulsa 70.000 = 72377
Pulsa 80.000 = 82609
Pulsa 90.000 = 92794
Pulsa 100.000 = 103005
Pulsa 200.000 = 207130
Pulsa 500.000 = 516145
# Data
Data Mini 1 GB 5 hari = 6946
Data Mini 2 GB 5 hari = 12275
Data Mini 1,5 GB 7 hari = 13178
Data 3 GB 30 hari = 19793
Data 5 GB 30 hari = 31973
Data 10 GB 30 hari = 63473
Data 15 GB 30 hari = 65128
# AlwaysOn
AlwaysOn 1,5 GB = 25841
AlwaysOn 2,5 GB = 31485
AlwaysOn 6 GB = 34060
AlwaysOn 10 GB = 63019
AlwaysOn 12 GB = 63019`},

{id:'vidio', nama:'Vidio', oleh:'Streaming', jenis:'Entertainment', motif:'play', warna:'pink',
 kolom:['hp|hp|Nomor HP akun Vidio|081234567890'], bantuan:'Nomor yang terdaftar di akun Vidio kamu.', item:`
# 30 hari
Platinum 30 hari = 47651
Voucher Platinum 30 hari = 48097
Voucher Diamond Mobile 30 hari = 50633
Platinum Extra 30 hari = 67064
Ultimate Mobile 30 hari = 112067
Ultimate Disney+ All Screen 30 hari = 210016
# 3 bulan
Platinum 3 bulan = 116480
Platinum Extra 3 bulan = 165013
Ultimate Mobile 3 bulan = 253253
Ultimate Disney+ All Screen 3 bulan = 487976
# 1 tahun
Platinum 1 tahun = 351202
Voucher Platinum 1 tahun = 351505
Platinum Extra 1 tahun = 487976
Ultimate Mobile 1 tahun = 840943
Ultimate Disney+ All Screen 1 tahun = 1516876`},

{id:'tiktok', nama:'TikTok Coin', oleh:'Gift card LIVE', jenis:'Entertainment', motif:'coin', warna:'ice',
 tukar:'Tukarkan kode di tiktok.com/coin/redeem setelah masuk ke akunmu.', item:`
80 Coins (Rp20.000) = 21427
210 Coins (Rp50.000) = 53566
400 Coins (Rp100.000) = 107132
800 Coins (Rp200.000) = 214262
2040 Coins (Rp500.000) = 535657
4100 Coins (Rp1.000.000) = 1071313`},

{id:'lita', nama:'Lita', oleh:'Lita Coins', jenis:'Entertainment', motif:'coin', warna:'violet',
 kolom:['teks|uid|ID|'], bantuan:'ID ada di halaman profil aplikasi Lita.', item:`
300 Lita Coins = 41902
600 Lita Coins = 83804
1000 Lita Coins = 138675
2000 Lita Coins = 277351
5000 Lita Coins = 693377
10000 Lita Coins = 1385755`}
];
