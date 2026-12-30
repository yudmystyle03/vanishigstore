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
5 Diamonds = 1652
10 Diamonds (9 + 1 bonus) = 3298
12 Diamonds (11 + 1 bonus) = 3835
19 Diamonds (17 + 2 bonus) = 6008
28 Diamonds (25 + 3 bonus) = 8747
33 Diamonds (30 + 3 bonus) = 10393
44 Diamonds (40 + 4 bonus) = 13090
59 Diamonds (53 + 6 bonus) = 17535
70 Diamonds (63 + 7 bonus) = 21364
85 Diamonds (77 + 8 bonus) = 25065
100 Diamonds (91 + 9 bonus) = 30015
110 Diamonds (100 + 10 bonus) = 33308
113 Diamonds (102 + 11 bonus) = 33822
148 Diamonds (134 + 14 bonus) = 44196
170 Diamonds (154 + 16 bonus) = 50134
222 Diamonds (200 + 22 bonus) = 66132
240 Diamonds (217 + 23 bonus) = 71745
277 Diamonds (250 + 27 bonus) = 82297
284 Diamonds (257 + 27 bonus) = 84825
296 Diamonds (256 + 40 bonus) = 87543
300 Diamonds (260 + 40 bonus) = 89013
344 Diamonds (300 + 44 bonus) = 102802
370 Diamonds (333 + 37 bonus) = 110624
408 Diamonds (367 + 41 bonus) = 120506
453 Diamonds (407 + 46 bonus) = 134038
514 Diamonds (461 + 53 bonus) = 152910
568 Diamonds (503 + 65 bonus) = 163949
600 Diamonds (532 + 68 bonus) = 174337
716 Diamonds (637 + 79 bonus) = 208086
875 Diamonds (774 + 101 bonus) = 251834
938 Diamonds (836 + 102 bonus) = 270917
1050 Diamonds (928 + 122 bonus) = 303589
1220 Diamonds (1075 + 145 bonus) = 352926
1443 Diamonds (1277 + 166 bonus) = 415757
2010 Diamonds (1708 + 302 bonus) = 547664
2625 Diamonds (2253 + 372 bonus) = 726331
3453 Diamonds (2985 + 468 bonus) = 963395
4020 Diamonds (3416 + 604 bonus) = 1095302
4830 Diamonds (4003 + 827 bonus) = 1313199
6840 Diamonds (5711 + 1129 bonus) = 1860837
8040 Diamonds (6832 + 1208 bonus) = 2190578
9660 Diamonds (8006 + 1654 bonus) = 2626372
10050 Diamonds (8540 + 1510 bonus) = 2738216
# Weekly dan Monthly
Weekly Elite Bundle = 16602
Weekly Diamond Pass = 31526
Weekly Diamond Pass 2x = 63026
Monthly Epic Bundle = 82552
Weekly Diamond Pass 3x = 94526
Weekly Diamond Pass 4x = 126026
Weekly Diamond Pass 5x = 157526`},

{id:'ff', nama:'Free Fire', oleh:'Garena', jenis:'Games', motif:'gem', warna:'gold',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
# Diamonds
5 Diamonds = 838
10 Diamonds = 1670
50 Diamonds = 6664
70 Diamonds = 9161
100 Diamonds = 13196
140 Diamonds = 18323
210 Diamonds = 28131
280 Diamonds = 36650
355 Diamonds = 45806
425 Diamonds = 54979
500 Diamonds = 64966
720 Diamonds = 91586
1000 Diamonds = 128210
1075 Diamonds = 137419
1440 Diamonds = 183199
2180 Diamonds = 278036
7290 Diamonds = 915626
# Membership
Level Up Pass = 9455
Membership Mingguan = 29340
BP Card = 43996
Membership Bulanan = 87968`},

{id:'pubgm', nama:'PUBG Mobile', oleh:'Tencent Games', jenis:'Games', motif:'aim', warna:'steel',
 kolom:['angka|uid|Player ID|5123456789'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
60 UC = 17408
325 UC = 87014
660 UC = 174002
1800 UC = 434964
3850 UC = 869902
8100 UC = 1739777`},

{id:'mcgg', nama:'Magic Chess: Go Go', oleh:'Vizta Games', jenis:'Games', motif:'crown', warna:'violet',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Buka profil di dalam game. Angka di dalam kurung adalah Server.', item:`
5 Diamonds = 1622
12 Diamonds = 3563
19 Diamonds = 5503
28 Diamonds = 8089
44 Diamonds = 12944
59 Diamonds = 17148
85 Diamonds = 24907
170 Diamonds = 49819
240 Diamonds = 70189
296 Diamonds = 82799
408 Diamonds = 118688
568 Diamonds = 162661
875 Diamonds = 250282
2010 Diamonds = 552271
4830 Diamonds = 1294305`},

{id:'codm', nama:'Call of Duty Mobile', oleh:'Garena', jenis:'Games', motif:'aim', warna:'green',
 kolom:['teks|uid|Open ID|'], bantuan:'Pakai Open ID, bukan UID.', item:`
31 CP = 4316
63 CP = 8626
128 CP = 17252
321 CP = 43129
645 CP = 86231
1373 CP = 172436
2060 CP = 258641
3564 CP = 431051
7656 CP = 862076`},

{id:'ace', nama:'Ace Racer', oleh:'NetEase', jenis:'Games', motif:'flag', warna:'pink',
 kolom:['teks|uid|ID|','pilih|server|Server|JAPAN_A,JAPAN_B,KOREA_A,KOREA_B,ASIA_A,ASIA_B,NORTH AMERICA_A,NORTH AMERICA_B,EUROPE_A,EUROPE_B'], bantuan:DIPROFIL, item:``},

{id:'rom', nama:'Ragnarok M: Eternal Love', oleh:'Gravity', jenis:'Games', motif:'sword', warna:'blue',
 kolom:['teks|uid|ID|','pilih|server|Server|Eternal Love,Midnight Party,Memory of Faith,Valhalla Glory,Port City'], bantuan:DIPROFIL, item:``},

{id:'aov', nama:'Arena of Valor', oleh:'Garena', jenis:'Games', motif:'sword', warna:'red',
 kolom:['teks|uid|Open ID|'], bantuan:'Pakai Open ID akun kamu.', item:`
40 Vouchers = 9508
90 Vouchers = 19014
230 Vouchers = 47537
470 Vouchers = 95046
950 Vouchers = 190066
1430 Vouchers = 285086
2390 Vouchers = 475125
4800 Vouchers = 865018`},

{id:'bs', nama:'Blood Strike', oleh:'NetEase', jenis:'Games', motif:'aim', warna:'red',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
100 Gold = 13742
200 Gold = 26699
300 Gold = 41252
400 Gold = 53405
500 Gold = 68615
800 Gold = 106784
1000 Gold = 137493
2000 Gold = 274912
5000 Gold = 687312`},

{id:'ffmax', nama:'Free Fire MAX', oleh:'Garena', jenis:'Games', motif:'gem', warna:'red',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
# Diamonds
5 Diamonds = 780
10 Diamonds = 1555
50 Diamonds = 6201
70 Diamonds = 8526
100 Diamonds = 12403
210 Diamonds = 25572
280 Diamonds = 34107
355 Diamonds = 42625
425 Diamonds = 51146
500 Diamonds = 60440
720 Diamonds = 85222
1000 Diamonds = 119303
1075 Diamonds = 127821
1440 Diamonds = 170418
2180 Diamonds = 255616
7290 Diamonds = 853540
# Membership
Membership Mingguan = 25844
Membership Bulanan = 77477`},

{id:'hok', nama:'Honor of Kings', oleh:'Tencent Games', jenis:'Games', motif:'crown', warna:'gold',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:DIPROFIL, item:`
16 Tokens = 3272
80 Tokens = 16193
240 Tokens = 48884
400 Tokens = 81560
560 Tokens = 114235
800 Tokens = 166748
1200 Tokens = 244937
2400 Tokens = 490001
4000 Tokens = 816755
8000 Tokens = 1668970`},

{id:'fcm', nama:'FC Mobile', oleh:'EA Sports', jenis:'Games', motif:'ball', warna:'green',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
40 FC Points = 6385
100 FC Points = 15713
520 FC Points = 77556
1070 FC Points = 156067
2200 FC Points = 322901
5750 FC Points = 784125
12000 FC Points = 1569231`},

{id:'sus', nama:'Super Sus', oleh:'PIProductions', jenis:'Games', motif:'star', warna:'violet',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
# Goldstar
100 Goldstar = 12257
310 Goldstar = 35814
520 Goldstar = 59516
1060 Goldstar = 121003
2180 Goldstar = 249565
5600 Goldstar = 638531
# Kartu dan pass
Weekly Card = 14200
Super Pass = 75500
Super Pass Bundle = 134942
Monthly Card = 141393
Super VIP Card = 165201`},

{id:'undawn', nama:'Undawn', oleh:'Garena', jenis:'Games', motif:'aim', warna:'gold',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
80 RC = 14263
250 RC = 42785
450 RC = 71291
Glory Pass Premium = 131978
920 RC = 141606
1850 RC = 284135
2800 RC = 390481
4750 RC = 651364
9600 RC = 1303572`},

{id:'growtopia', nama:'Growtopia', oleh:'Ubisoft Entertainment', jenis:'Games', motif:'cube', warna:'green',
 kolom:['teks|uid|GrowID|'], bantuan:'GrowID adalah nama yang kamu pakai untuk masuk ke game.', item:`
Gem Fountain = 70595
It's Rainin' Gems = 141305
Royal Grow Pass = 141305
Gem Bounty = 424144
1 Year Subscription Token = 706984
Gem Abundance = 706984`},

{id:'msa', nama:'Metal Slug: Awakening', oleh:'VNG', jenis:'Games', motif:'crystal', warna:'red',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
60 Ruby = 13052
310 Ruby = 60598
630 Ruby = 116843
1300 Ruby = 233659
3200 Ruby = 605740
6500 Ruby = 1168188`},

{id:'rtw', nama:'Ragnarok Twilight', oleh:'Gravity Game Vision', jenis:'Games', motif:'sword', warna:'violet',
 kolom:['teks|uid|ID|','teks|server|Server|'], bantuan:DIPROFIL, item:`
35 Big Cat Gem = 77625
70 Big Cat Gem = 155241
180 Big Cat Gem = 399290
360 Big Cat Gem = 799462
680 Big Cat Gem = 1504400
1200 Big Cat Gem = 2664627
3000 Big Cat Gem = 6657411
4000 Big Cat Gem = 8881845`},

{id:'sd', nama:'Speed Drifters', oleh:'Garena', jenis:'Games', motif:'flag', warna:'blue',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
56 Diamonds = 9560
112 Diamonds = 19121
282 Diamonds = 47801
579 Diamonds = 95576
1230 Diamonds = 191126
1845 Diamonds = 286676
3134 Diamonds = 477776
6279 Diamonds = 955526`},

{id:'mlmy', nama:'Mobile Legends MY', oleh:'Region Malaysia', jenis:'Games', motif:'gem', warna:'violet',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Khusus akun region Malaysia. Angka di dalam kurung pada profil adalah Server.', item:`
# Diamonds
14 Diamonds (13 + 1 bonus) = 4895
28 Diamonds (26 + 2 bonus) = 9790
42 Diamonds (38 + 4 bonus) = 14733
56 Diamonds (51 + 5 bonus) = 19628
70 Diamonds (64 + 6 bonus) = 24431
84 Diamonds (76 + 8 bonus) = 29465
112 Diamonds (102 + 10 bonus) = 39164
140 Diamonds (127 + 13 bonus) = 48817
154 Diamonds (140 + 14 bonus) = 53712
182 Diamonds (165 + 17 bonus) = 63549
210 Diamonds (191 + 19 bonus) = 73248
266 Diamonds (242 + 24 bonus) = 92876
284 Diamonds (254 + 30 bonus) = 97911
298 Diamonds (267 + 31 bonus) = 102807
326 Diamonds (292 + 34 bonus) = 112644
355 Diamonds (317 + 38 bonus) = 122389
397 Diamonds (355 + 42 bonus) = 137122
425 Diamonds (381 + 44 bonus) = 146820
429 Diamonds (383 + 46 bonus) = 146867
495 Diamonds (444 + 51 bonus) = 171206
537 Diamonds (482 + 55 bonus) = 185938
569 Diamonds (510 + 59 bonus) = 195683
611 Diamonds (548 + 63 bonus) = 210416
639 Diamonds (574 + 65 bonus) = 220115
716 Diamonds (633 + 83 bonus) = 244778
784 Diamonds (700 + 84 bonus) = 269256
858 Diamonds (766 + 92 bonus) = 293733
928 Diamonds (830 + 98 bonus) = 318165
1000 Diamonds (887 + 113 bonus) = 342690
1071 Diamonds (950 + 121 bonus) = 339446
1084 Diamonds (940 + 144 bonus) = 366059
1145 Diamonds (1016 + 129 bonus) = 391645
1446 Diamonds (1252 + 194 bonus) = 488171
2162 Diamonds (1885 + 277 bonus) = 732949
2976 Diamonds (2501 + 475 bonus) = 979113
3692 Diamonds (3134 + 558 bonus) = 1223892
4422 Diamonds (3753 + 669 bonus) = 1467285
5952 Diamonds (5002 + 950 bonus) = 1958227
6381 Diamonds (5385 + 996 bonus) = 2105094
7502 Diamonds (6252 + 1250 bonus) = 2443165
10478 Diamonds (8753 + 1725 bonus) = 3422279
15004 Diamonds (12504 + 2500 bonus) = 4886330
17980 Diamonds (15005 + 2975 bonus) = 5865444
22506 Diamonds (18756 + 3750 bonus) = 7329496
25482 Diamonds (21257 + 4225 bonus) = 8308609
30008 Diamonds (25008 + 5000 bonus) = 9772661
32984 Diamonds (27509 + 5475 bonus) = 10751774
37510 Diamonds (31260 + 6250 bonus) = 12215826
# Pass dan pack
Weekly Elite Pack = 19259
Weekly Diamond Pass = 41844
Weekly Diamond Pass 2x = 83687
Monthly Elite Pack = 95741
Weekly Diamond Pass 3x = 125531
Weekly Diamond Pass 4x = 167374
Twilight Pass = 208908
Weekly Diamond Pass 5x = 209218`},

{id:'mlph', nama:'Mobile Legends PH', oleh:'Region Philippines', jenis:'Games', motif:'gem', warna:'pink',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Khusus akun region Filipina. Angka di dalam kurung pada profil adalah Server.', item:`
# Diamonds
5 Diamonds = 1603
11 Diamonds (10 + 1 bonus) = 3170
22 Diamonds (20 + 2 bonus) = 6340
56 Diamonds (51 + 5 bonus) = 15850
112 Diamonds (102 + 10 bonus) = 32118
223 Diamonds (203 + 20 bonus) = 64236
336 Diamonds (303 + 33 bonus) = 96354
570 Diamonds (504 + 66 bonus) = 160592
1163 Diamonds (1007 + 156 bonus) = 321182
2398 Diamonds (2015 + 383 bonus) = 633953
6042 Diamonds (5035 + 1007 bonus) = 1605919
# Top up pertama
100 Diamonds (50 + 50 bonus) = 16044
300 Diamonds (150 + 150 bonus) = 47537
500 Diamonds (250 + 250 bonus) = 79010
1000 Diamonds (500 + 500 bonus) = 159951
# Pass dan pack
Diamond Pass = 15517
Weekly Elite Pack = 16044
Weekly Diamond Pass = 32583
Monthly Elite Pack = 79010
Twilight Pass = 159951`},

{id:'sm', nama:'Sausage Man', oleh:'XD Entertainment', jenis:'Games', motif:'candy', warna:'pink',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
61 Candies = 12928
186 Candies = 39519
318 Candies = 66109
1378 Candies = 265023
2118 Candies = 395331
3548 Candies = 660501
7108 Candies = 1323794`},

{id:'df', nama:'Delta Force', oleh:'Garena', jenis:'Games', motif:'coin', warna:'green',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
18 Delta Coins = 4415
30 Delta Coins = 7460
60 Delta Coins = 14816
300 Delta Coins = 75521
420 Delta Coins = 108386
680 Delta Coins = 150911
1280 Delta Coins = 297386
1680 Delta Coins = 374981
3280 Delta Coins = 754766
6480 Delta Coins = 1479686
12960 Delta Coins = 3413366
19440 Delta Coins = 5120246`},

{id:'afk', nama:'AFK Journey', oleh:'Farlight', jenis:'Games', motif:'crystal', warna:'gold',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
# Dragon Crystals
21 Dragon Crystals (20 + 1 bonus) = 15685
126 Dragon Crystals (120 + 6 bonus) = 77445
294 Dragon Crystals (280 + 14 bonus) = 155869
588 Dragon Crystals (560 + 28 bonus) = 322521
1554 Dragon Crystals (1480 + 74 bonus) = 783266
3150 Dragon Crystals (3000 + 150 bonus) = 1567514
# Paket
Esperia Monthly Classic Gazette = 77445
Esperia Monthly Premium Gazette = 244097
Growth Bundle = 469567`},

{id:'la', nama:'LifeAfter', oleh:'NetEase', jenis:'Games', motif:'coin', warna:'steel',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
65 Credits = 15114
330 Credits = 71370
558 Credits = 109153
1108 Credits = 223624
2268 Credits = 447808
3468 Credits = 699700
5768 Credits = 1105525
7768 Credits = 1483362`},

{id:'val', nama:'Valorant', oleh:'Riot Games', jenis:'PC game', motif:'aim', warna:'pink',
 kolom:['riot|uid|Riot ID|Nama#TAG'], bantuan:'Tulis Riot ID lengkap dengan tagar di belakangnya.', item:`
475 VP = 54393
950 VP = 108760
1000 VP = 108760
1475 VP = 163127
2000 VP = 217494
2525 VP = 271860
3050 VP = 326227
3650 VP = 377680
4100 VP = 434959
4650 VP = 486414
5350 VP = 542721
5825 VP = 597088
6350 VP = 651455
7400 VP = 760187
8990 VP = 920374
10700 VP = 1085415
11475 VP = 1121336`},

{id:'pb', nama:'Point Blank', oleh:'Zepetto', jenis:'PC game', motif:'aim', warna:'blue',
 kolom:['teks|uid|ID akun|'], bantuan:'Tulis ID yang dipakai untuk masuk ke game, tanpa password.', item:`
1200 PB Cash = 9245
2400 PB Cash = 18806
6000 PB Cash = 45998
12000 PB Cash = 92426
24000 PB Cash = 187982
36000 PB Cash = 281957
60000 PB Cash = 469907`},

{id:'rbx', nama:'Roblox', oleh:'Roblox Corporation', jenis:'Voucher', motif:'card', warna:'steel',
 tukar:'Tukarkan kode di roblox.com/redeem setelah masuk ke akunmu.', item:`
# Gift card
Gift Card Rp50.000 = 50840
Gift Card Rp65.000 = 64199
Gift Card Rp100.000 = 98768
Gift Card Rp200.000 = 197537
Gift Card Rp500.000 = 493840
# Robux
800 Robux = 171603
2000 Robux = 428294
4500 Robux = 951965
10000 Robux = 1934226`},

{id:'gplay', nama:'Google Play', oleh:'Voucher Indonesia', jenis:'Voucher', motif:'card', warna:'green',
 tukar:'Tukarkan kode di Play Store: foto profil, Pembayaran & langganan, Tukarkan kode.', item:`
Rp5.000 = 5144
Rp10.000 = 10288
Rp16.000 = 16461
Rp20.000 = 20576
Rp35.000 = 36008
Rp49.000 = 50412
Rp50.000 = 51441
Rp65.000 = 67284
Rp79.000 = 81275
Rp100.000 = 102880
Rp129.000 = 132716
Rp150.000 = 154321
Rp159.000 = 163580
Rp249.000 = 256172
Rp329.000 = 338476
Rp399.000 = 410492
Rp500.000 = 514401
Rp649.000 = 667692
Rp1.000.000 = 1028802
Rp1.299.000 = 1336413
Rp1.500.000 = 1503816
Rp1.599.000 = 1645054`},

{id:'steam', nama:'Steam Wallet (IDR)', oleh:'Voucher', jenis:'Voucher', motif:'card', warna:'blue',
 tukar:'Tukarkan kode di store.steampowered.com/account/redeemwalletcode.', item:`
Rp6.000 = 6346
Rp8.000 = 8318
Rp12.000 = 12425
Rp45.000 = 46581
Rp60.000 = 62122
Rp90.000 = 93184
Rp120.000 = 124245
Rp250.000 = 259167
Rp400.000 = 414474
Rp600.000 = 621081`},

{id:'psn', nama:'PSN Voucher (Indonesia)', oleh:'PlayStation Store', jenis:'Voucher', motif:'card', warna:'violet',
 tukar:'Khusus akun PSN region Indonesia. Tukarkan kode di PlayStation Store.', item:`
Rp100.000 = 99716
Rp200.000 = 196292
Rp225.000 = 222075
Rp300.000 = 299150
Rp600.000 = 598301
Rp1.000.000 = 997168
Rp1.500.000 = 1495751`},

{id:'mc', nama:'Minecraft', oleh:'Mojang Studios', jenis:'Voucher', motif:'cube', warna:'gold',
 tukar:'Tukarkan kode di minecraft.net/redeem setelah masuk ke akunmu.', item:`
1720 Minecoins = 207312
Minecraft (PC/Mac) = 391721
3500 Minecoins = 436658`},

{id:'pln', nama:'Token PLN', oleh:'Listrik prabayar', jenis:'PLN', motif:'bolt', warna:'gold',
 kolom:['meter|meter|Nomor meter|12345678901'], bantuan:'11 atau 12 angka, tertulis di meteran listrik.', item:`
Token Rp20.000 = 22080
Token Rp50.000 = 52145
Token Rp200.000 = 202399
Token Rp500.000 = 502080`},

{id:'tsel', nama:'Telkomsel', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'red', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5582
Pulsa 15.000 = 15145
Pulsa 20.000 = 20199
Pulsa 25.000 = 25070
Pulsa 30.000 = 29860
Pulsa 35.000 = 34950
Pulsa 40.000 = 39700
Pulsa 45.000 = 44707
Pulsa 50.000 = 49620
Pulsa 55.000 = 54545
Pulsa 60.000 = 59464
Pulsa 70.000 = 69302
Pulsa 75.000 = 73705
Pulsa 80.000 = 79140
Pulsa 85.000 = 84059
Pulsa 90.000 = 88978
Pulsa 95.000 = 93897
Pulsa 100.000 = 99250
Pulsa 150.000 = 149150
Pulsa 200.000 = 199150
Pulsa 300.000 = 298395
Pulsa 500.000 = 497395
# Data TikTok
Ketengan TikTok 1 GB 1 hari = 6925
Ketengan TikTok 1 GB 3 hari = 10185
Ketengan TikTok 2 GB 3 hari = 16025
Ketengan TikTok 3 GB 7 hari = 26350
Ketengan TikTok 5 GB 30 hari = 38225
Ketengan TikTok 10 GB 30 hari = 62375
# Data WhatsApp
Internet WhatsApp 1 GB 1 hari = 7955
Internet WhatsApp 2 GB 3 hari = 16025
Internet WhatsApp 1 GB 7 hari = 19625
Internet WhatsApp 2 GB 7 hari = 21675
Internet WhatsApp 5 GB 30 hari = 38225
# Data Mini
Data Mini 1 GB 1 hari = 8680
Data Mini 3 GB 1 hari = 10025
Data Mini 1 GB 3 hari = 11410
Data Mini 2 GB 3 hari = 12925
Data Mini 5 GB 7 hari = 25445
Data Mini 5 GB 3 hari = 45825
Data Mini 10 GB 7 hari = 64020
# Data Malam
Data Malam 5 GB 7 hari = 14535
# Data Flash
Data Flash 1 GB 30 hari = 17810
Data Flash 2 GB 30 hari = 33825
Data Flash 3 GB 30 hari = 38575
Data Flash 7 GB 30 hari = 43625
Data Flash 4 GB 30 hari = 53425
Data Flash 5 GB 30 hari = 63425
Data Flash 6 GB 30 hari = 68925
Data Flash 8 GB 30 hari = 73425
Data Flash 10 GB 30 hari = 90425
Data Flash 15 GB 30 hari = 92900
Data Flash 25 GB 30 hari = 137900
Data Flash 50 GB 30 hari = 169900
Data Flash 75 GB 30 hari = 192445
Data Flash 100 GB 30 hari = 227925
# Data Game
GamesMAX Unlimited Play Silver Free Fire = 24660
GamesMAX Unlimited Play Silver Mobile Legends = 24910`},

{id:'axis', nama:'Axis', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'violet', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6249
Pulsa 10.000 = 11249
Pulsa 15.000 = 15420
Pulsa 25.000 = 25410
Pulsa 30.000 = 30425
Pulsa 40.000 = 40420
Pulsa 50.000 = 50424
Pulsa 100.000 = 100199
Pulsa 150.000 = 150525
Pulsa 200.000 = 200525
Pulsa 300.000 = 300525
Pulsa 500.000 = 500525
# Data
Data 500 MB 30 hari = 6440
Data Mini 1 GB 5 hari = 12955
Data 5 GB 30 hari = 38475
Data 12 GB 30 hari = 50725`},

{id:'xl', nama:'XL', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'blue', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6249
Pulsa 10.000 = 11249
Pulsa 15.000 = 15415
Pulsa 25.000 = 25410
Pulsa 30.000 = 30425
Pulsa 40.000 = 40420
Pulsa 50.000 = 50424
Pulsa 60.000 = 60420
Pulsa 70.000 = 70420
Pulsa 80.000 = 80420
Pulsa 90.000 = 90420
Pulsa 100.000 = 100199
Pulsa 150.000 = 150525
Pulsa 200.000 = 200525
Pulsa 300.000 = 300525
Pulsa 500.000 = 500525
# Data
Data 1 GB 30 hari = 8250
Data 2 GB 30 hari = 14430
Data 3 GB 30 hari = 21575
Data 4 GB 30 hari = 28575
Data 5 GB 30 hari = 35545
Data 6 GB 30 hari = 48475
Data 7 GB 30 hari = 56475
Data 8 GB 30 hari = 64475
Data 9 GB 30 hari = 72475
Data 10 GB 30 hari = 80475
Data 30 GB 30 hari = 100425`},

{id:'isat', nama:'Indosat', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'gold', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5385
Pulsa 10.000 = 11864
Pulsa 15.000 = 16125
Pulsa 20.000 = 21270
Pulsa 25.000 = 26250
Pulsa 30.000 = 31090
Pulsa 40.000 = 40330
Pulsa 50.000 = 50180
Pulsa 60.000 = 60030
Pulsa 70.000 = 69880
Pulsa 80.000 = 79730
Pulsa 90.000 = 89675
Pulsa 100.000 = 96925
Pulsa 150.000 = 148900
Pulsa 200.000 = 198150
Pulsa 250.000 = 247515
Pulsa 300.000 = 296765
Pulsa 400.000 = 395265
Pulsa 500.000 = 494035
# Data 30 hari
Data 1 GB 30 hari = 6993
Data 2 GB 30 hari = 18910
Data 3 GB 30 hari = 17560
Data 4 GB 30 hari = 22835
Data 5 GB 30 hari = 28475
Data 6 GB 30 hari = 41105
Data 7 GB 30 hari = 40645
Data 8 GB 30 hari = 45315
Data 9 GB 30 hari = 50925
Data 10 GB 30 hari = 56525
Data 30 GB 30 hari = 182425
# Freedom Internet 28 hari
Freedom Internet 3 GB = 30760
Freedom Internet 5,5 GB = 32850
Freedom Internet 10 GB = 38700
Freedom Internet 16 GB = 58400
Freedom Internet 18 GB = 71150
Freedom Internet 25 GB = 86060
Freedom Internet 42 GB = 116100
Freedom Internet Sensasi 100 GB = 119925`},

{id:'sf', nama:'Smartfren', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'pink', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5377
Pulsa 10.000 = 10362
Pulsa 15.000 = 15365
Pulsa 20.000 = 20345
Pulsa 25.000 = 25315
Pulsa 30.000 = 30330
Pulsa 35.000 = 35240
Pulsa 40.000 = 40240
Pulsa 45.000 = 45240
Pulsa 50.000 = 50240
Pulsa 55.000 = 55235
Pulsa 60.000 = 60235
Pulsa 65.000 = 65230
Pulsa 70.000 = 70135
Pulsa 75.000 = 75135
Pulsa 80.000 = 80135
Pulsa 85.000 = 85125
Pulsa 90.000 = 90100
Pulsa 95.000 = 95035
Pulsa 100.000 = 100025
Pulsa 150.000 = 150495
Pulsa 200.000 = 200495
Pulsa 300.000 = 300495
Pulsa 500.000 = 500495
# Data volume
Data YouTube 10 GB 7 hari = 17410
Volume 6 GB 7 hari = 17580
Volume 11 GB 30 hari = 36050
Volume 20.000 = 34260
Volume 30.000 = 41725
Volume 60.000 = 68925
Volume 100.000 = 107275
# Unlimited harian
Unlimited 1 GB per hari, 7 hari = 20400
Unlimited 1 GB per hari, 14 hari = 38325
Unlimited 700 MB per hari, 28 hari = 65125
Unlimited 2 GB per hari, 28 hari = 90775
Unlimited 3 GB per hari, 28 hari = 120950`},

{id:'tri', nama:'Tri', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'steel', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6220
Pulsa 10.000 = 11165
Pulsa 15.000 = 16045
Pulsa 20.000 = 20900
Pulsa 25.000 = 25825
Pulsa 30.000 = 30815
Pulsa 40.000 = 39805
Pulsa 50.000 = 49420
Pulsa 60.000 = 59225
Pulsa 70.000 = 68930
Pulsa 80.000 = 78675
Pulsa 90.000 = 88375
Pulsa 100.000 = 98100
Pulsa 200.000 = 197266
Pulsa 500.000 = 491566
# Data
Data Mini 1 GB 5 hari = 6615
Data Mini 2 GB 5 hari = 11690
Data Mini 1,5 GB 7 hari = 12550
Data 3 GB 30 hari = 18850
Data 5 GB 30 hari = 30450
Data 10 GB 30 hari = 60450
Data 15 GB 30 hari = 62026
# AlwaysOn
AlwaysOn 1,5 GB = 24610
AlwaysOn 2,5 GB = 29985
AlwaysOn 6 GB = 32438
AlwaysOn 10 GB = 60018
AlwaysOn 12 GB = 60018`},

{id:'vidio', nama:'Vidio', oleh:'Streaming', jenis:'Entertainment', motif:'play', warna:'pink',
 kolom:['hp|hp|Nomor HP akun Vidio|081234567890'], bantuan:'Nomor yang terdaftar di akun Vidio kamu.', item:`
# 30 hari
Platinum 30 hari = 45381
Voucher Platinum 30 hari = 45806
Voucher Diamond Mobile 30 hari = 48221
Platinum Extra 30 hari = 63870
Ultimate Mobile 30 hari = 106730
Ultimate Disney+ All Screen 30 hari = 200015
# 3 bulan
Platinum 3 bulan = 110933
Platinum Extra 3 bulan = 157155
Ultimate Mobile 3 bulan = 241193
Ultimate Disney+ All Screen 3 bulan = 464739
# 1 tahun
Platinum 1 tahun = 334478
Voucher Platinum 1 tahun = 334766
Platinum Extra 1 tahun = 464739
Ultimate Mobile 1 tahun = 800898
Ultimate Disney+ All Screen 1 tahun = 1444643`},

{id:'tiktok', nama:'TikTok Coin', oleh:'Gift card LIVE', jenis:'Entertainment', motif:'coin', warna:'ice',
 tukar:'Tukarkan kode di tiktok.com/coin/redeem setelah masuk ke akunmu.', item:`
80 Coins (Rp20.000) = 20406
210 Coins (Rp50.000) = 51015
400 Coins (Rp100.000) = 102030
800 Coins (Rp200.000) = 204059
2040 Coins (Rp500.000) = 510149
4100 Coins (Rp1.000.000) = 1020298`},

{id:'lita', nama:'Lita', oleh:'Lita Coins', jenis:'Entertainment', motif:'coin', warna:'violet',
 kolom:['teks|uid|ID|'], bantuan:'ID ada di halaman profil aplikasi Lita.', item:`
300 Lita Coins = 39906
600 Lita Coins = 79813
1000 Lita Coins = 132071
2000 Lita Coins = 264143
5000 Lita Coins = 660359
10000 Lita Coins = 1319766`}
];
