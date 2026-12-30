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
5 Diamonds = 1704
10 Diamonds (9 + 1 bonus) = 3365
12 Diamonds (11 + 1 bonus) = 3912
19 Diamonds (17 + 2 bonus) = 6128
28 Diamonds (25 + 3 bonus) = 8922
33 Diamonds (30 + 3 bonus) = 10601
44 Diamonds (40 + 4 bonus) = 13352
59 Diamonds (53 + 6 bonus) = 17886
70 Diamonds (63 + 7 bonus) = 21792
85 Diamonds (77 + 8 bonus) = 25566
100 Diamonds (91 + 9 bonus) = 30616
110 Diamonds (100 + 10 bonus) = 33974
113 Diamonds (102 + 11 bonus) = 34498
148 Diamonds (134 + 14 bonus) = 45080
170 Diamonds (154 + 16 bonus) = 51138
222 Diamonds (200 + 22 bonus) = 67456
240 Diamonds (217 + 23 bonus) = 73181
277 Diamonds (250 + 27 bonus) = 83944
284 Diamonds (257 + 27 bonus) = 86523
296 Diamonds (256 + 40 bonus) = 89294
300 Diamonds (260 + 40 bonus) = 90793
344 Diamonds (300 + 44 bonus) = 104859
370 Diamonds (333 + 37 bonus) = 112837
408 Diamonds (367 + 41 bonus) = 122917
453 Diamonds (407 + 46 bonus) = 136719
514 Diamonds (461 + 53 bonus) = 155970
568 Diamonds (503 + 65 bonus) = 167229
600 Diamonds (532 + 68 bonus) = 177824
716 Diamonds (637 + 79 bonus) = 212249
875 Diamonds (774 + 101 bonus) = 256871
938 Diamonds (836 + 102 bonus) = 276335
1050 Diamonds (928 + 122 bonus) = 309661
1220 Diamonds (1075 + 145 bonus) = 359985
1443 Diamonds (1277 + 166 bonus) = 424072
2010 Diamonds (1708 + 302 bonus) = 558618
2625 Diamonds (2253 + 372 bonus) = 740858
3453 Diamonds (2985 + 468 bonus) = 982663
4020 Diamonds (3416 + 604 bonus) = 1117209
4830 Diamonds (4003 + 827 bonus) = 1339463
6840 Diamonds (5711 + 1129 bonus) = 1898055
8040 Diamonds (6832 + 1208 bonus) = 2234390
9660 Diamonds (8006 + 1654 bonus) = 2678900
10050 Diamonds (8540 + 1510 bonus) = 2792982
# Weekly dan Monthly
Weekly Elite Bundle = 16934
Weekly Diamond Pass = 32158
Weekly Diamond Pass 2x = 64288
Monthly Epic Bundle = 84203
Weekly Diamond Pass 3x = 96418
Weekly Diamond Pass 4x = 128548
Weekly Diamond Pass 5x = 160678`},

{id:'ff', nama:'Free Fire', oleh:'Garena', jenis:'Games', motif:'gem', warna:'gold',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
# Diamonds
5 Diamonds = 914
10 Diamonds = 1722
50 Diamonds = 6798
70 Diamonds = 9345
100 Diamonds = 13460
140 Diamonds = 18689
210 Diamonds = 28694
280 Diamonds = 37384
355 Diamonds = 46723
425 Diamonds = 56079
500 Diamonds = 66265
720 Diamonds = 93419
1000 Diamonds = 130775
1075 Diamonds = 140168
1440 Diamonds = 186864
2180 Diamonds = 283597
7290 Diamonds = 933940
# Membership
Level Up Pass = 9645
Membership Mingguan = 29928
BP Card = 44876
Membership Bulanan = 89728`},

{id:'pubgm', nama:'PUBG Mobile', oleh:'Tencent Games', jenis:'Games', motif:'aim', warna:'steel',
 kolom:['angka|uid|Player ID|5123456789'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
60 UC = 17757
325 UC = 88754
660 UC = 177482
1800 UC = 443663
3850 UC = 887301
8100 UC = 1774573`},

{id:'mcgg', nama:'Magic Chess: Go Go', oleh:'Vizta Games', jenis:'Games', motif:'crown', warna:'violet',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Buka profil di dalam game. Angka di dalam kurung adalah Server.', item:`
5 Diamonds = 1676
12 Diamonds = 3635
19 Diamonds = 5614
28 Diamonds = 8251
44 Diamonds = 13204
59 Diamonds = 17491
85 Diamonds = 25405
170 Diamonds = 50816
240 Diamonds = 71594
296 Diamonds = 84455
408 Diamonds = 121062
568 Diamonds = 165914
875 Diamonds = 255288
2010 Diamonds = 563316
4830 Diamonds = 1320191`},

{id:'codm', nama:'Call of Duty Mobile', oleh:'Garena', jenis:'Games', motif:'aim', warna:'green',
 kolom:['teks|uid|Open ID|'], bantuan:'Pakai Open ID, bukan UID.', item:`
31 CP = 4402
63 CP = 8798
128 CP = 17597
321 CP = 43992
645 CP = 87957
1373 CP = 175886
2060 CP = 263815
3564 CP = 439673
7656 CP = 879319`},

{id:'ace', nama:'Ace Racer', oleh:'NetEase', jenis:'Games', motif:'flag', warna:'pink',
 kolom:['teks|uid|ID|','pilih|server|Server|JAPAN_A,JAPAN_B,KOREA_A,KOREA_B,ASIA_A,ASIA_B,NORTH AMERICA_A,NORTH AMERICA_B,EUROPE_A,EUROPE_B'], bantuan:DIPROFIL, item:``},

{id:'rom', nama:'Ragnarok M: Eternal Love', oleh:'Gravity', jenis:'Games', motif:'sword', warna:'blue',
 kolom:['teks|uid|ID|','pilih|server|Server|Eternal Love,Midnight Party,Memory of Faith,Valhalla Glory,Port City'], bantuan:DIPROFIL, item:``},

{id:'aov', nama:'Arena of Valor', oleh:'Garena', jenis:'Games', motif:'sword', warna:'red',
 kolom:['teks|uid|Open ID|'], bantuan:'Pakai Open ID akun kamu.', item:`
40 Vouchers = 9698
90 Vouchers = 19395
230 Vouchers = 48487
470 Vouchers = 96947
950 Vouchers = 193867
1430 Vouchers = 290787
2390 Vouchers = 484628
4800 Vouchers = 882320`},

{id:'bs', nama:'Blood Strike', oleh:'NetEase', jenis:'Games', motif:'aim', warna:'red',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
100 Gold = 14018
200 Gold = 27234
300 Gold = 42078
400 Gold = 54473
500 Gold = 69988
800 Gold = 108920
1000 Gold = 140244
2000 Gold = 280410
5000 Gold = 701059`},

{id:'ffmax', nama:'Free Fire MAX', oleh:'Garena', jenis:'Games', motif:'gem', warna:'red',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:'Player ID ada di halaman profil di dalam game.', item:`
# Diamonds
5 Diamonds = 858
10 Diamonds = 1611
50 Diamonds = 6326
70 Diamonds = 8697
100 Diamonds = 12651
210 Diamonds = 26084
280 Diamonds = 34790
355 Diamonds = 43478
425 Diamonds = 52169
500 Diamonds = 61649
720 Diamonds = 86927
1000 Diamonds = 121689
1075 Diamonds = 130378
1440 Diamonds = 173827
2180 Diamonds = 260729
7290 Diamonds = 870611
# Membership
Membership Mingguan = 26361
Membership Bulanan = 79028`},

{id:'hok', nama:'Honor of Kings', oleh:'Tencent Games', jenis:'Games', motif:'crown', warna:'gold',
 kolom:['angka|uid|Player ID|1234567890'], bantuan:DIPROFIL, item:`
16 Tokens = 3337
80 Tokens = 16517
240 Tokens = 49862
400 Tokens = 83192
560 Tokens = 116520
800 Tokens = 170084
1200 Tokens = 249835
2400 Tokens = 499802
4000 Tokens = 833090
8000 Tokens = 1702350`},

{id:'fcm', nama:'FC Mobile', oleh:'EA Sports', jenis:'Games', motif:'ball', warna:'green',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
40 FC Points = 6514
100 FC Points = 16028
520 FC Points = 79107
1070 FC Points = 159189
2200 FC Points = 329360
5750 FC Points = 799809
12000 FC Points = 1600616`},

{id:'sus', nama:'Super Sus', oleh:'PIProductions', jenis:'Games', motif:'star', warna:'violet',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
# Goldstar
100 Goldstar = 12502
310 Goldstar = 36531
520 Goldstar = 60707
1060 Goldstar = 123424
2180 Goldstar = 254557
5600 Goldstar = 651303
# Kartu dan pass
Weekly Card = 14484
Super Pass = 77011
Super Pass Bundle = 137641
Monthly Card = 144221
Super VIP Card = 168506`},

{id:'undawn', nama:'Undawn', oleh:'Garena', jenis:'Games', motif:'aim', warna:'gold',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
80 RC = 14549
250 RC = 43642
450 RC = 72717
Glory Pass Premium = 134618
920 RC = 144438
1850 RC = 289818
2800 RC = 398292
4750 RC = 664392
9600 RC = 1329644`},

{id:'growtopia', nama:'Growtopia', oleh:'Ubisoft Entertainment', jenis:'Games', motif:'cube', warna:'green',
 kolom:['teks|uid|GrowID|'], bantuan:'GrowID adalah nama yang kamu pakai untuk masuk ke game.', item:`
Gem Fountain = 72007
It's Rainin' Gems = 144132
Royal Grow Pass = 144132
Gem Bounty = 432628
1 Year Subscription Token = 721124
Gem Abundance = 721124`},

{id:'msa', nama:'Metal Slug: Awakening', oleh:'VNG', jenis:'Games', motif:'crystal', warna:'red',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
60 Ruby = 13313
310 Ruby = 61810
630 Ruby = 119181
1300 Ruby = 238333
3200 Ruby = 617855
6500 Ruby = 1191552`},

{id:'rtw', nama:'Ragnarok Twilight', oleh:'Gravity Game Vision', jenis:'Games', motif:'sword', warna:'violet',
 kolom:['teks|uid|ID|','teks|server|Server|'], bantuan:DIPROFIL, item:`
35 Big Cat Gem = 79179
70 Big Cat Gem = 158347
180 Big Cat Gem = 407277
360 Big Cat Gem = 815451
680 Big Cat Gem = 1534488
1200 Big Cat Gem = 2717920
3000 Big Cat Gem = 6790559
4000 Big Cat Gem = 9059482`},

{id:'sd', nama:'Speed Drifters', oleh:'Garena', jenis:'Games', motif:'flag', warna:'blue',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
56 Diamonds = 9752
112 Diamonds = 19503
282 Diamonds = 48758
579 Diamonds = 97489
1230 Diamonds = 194950
1845 Diamonds = 292411
3134 Diamonds = 487333
6279 Diamonds = 974638`},

{id:'mlmy', nama:'Mobile Legends MY', oleh:'Region Malaysia', jenis:'Games', motif:'gem', warna:'violet',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Khusus akun region Malaysia. Angka di dalam kurung pada profil adalah Server.', item:`
# Diamonds
14 Diamonds (13 + 1 bonus) = 5043
28 Diamonds (26 + 2 bonus) = 10085
42 Diamonds (38 + 4 bonus) = 15175
56 Diamonds (51 + 5 bonus) = 20217
70 Diamonds (64 + 6 bonus) = 25165
84 Diamonds (76 + 8 bonus) = 30350
112 Diamonds (102 + 10 bonus) = 40339
140 Diamonds (127 + 13 bonus) = 50282
154 Diamonds (140 + 14 bonus) = 55324
182 Diamonds (165 + 17 bonus) = 65456
210 Diamonds (191 + 19 bonus) = 75446
266 Diamonds (242 + 24 bonus) = 95663
284 Diamonds (254 + 30 bonus) = 100849
298 Diamonds (267 + 31 bonus) = 105891
326 Diamonds (292 + 34 bonus) = 116023
355 Diamonds (317 + 38 bonus) = 126061
397 Diamonds (355 + 42 bonus) = 141236
425 Diamonds (381 + 44 bonus) = 151226
429 Diamonds (383 + 46 bonus) = 151273
495 Diamonds (444 + 51 bonus) = 176343
537 Diamonds (482 + 55 bonus) = 191517
569 Diamonds (510 + 59 bonus) = 201554
611 Diamonds (548 + 63 bonus) = 216729
639 Diamonds (574 + 65 bonus) = 226719
716 Diamonds (633 + 83 bonus) = 252122
784 Diamonds (700 + 84 bonus) = 277334
858 Diamonds (766 + 92 bonus) = 302545
928 Diamonds (830 + 98 bonus) = 327710
1000 Diamonds (887 + 113 bonus) = 352971
1071 Diamonds (950 + 121 bonus) = 349629
1084 Diamonds (940 + 144 bonus) = 377042
1145 Diamonds (1016 + 129 bonus) = 403395
1446 Diamonds (1252 + 194 bonus) = 502817
2162 Diamonds (1885 + 277 bonus) = 754938
2976 Diamonds (2501 + 475 bonus) = 1008488
3692 Diamonds (3134 + 558 bonus) = 1260608
4422 Diamonds (3753 + 669 bonus) = 1511303
5952 Diamonds (5002 + 950 bonus) = 2016974
6381 Diamonds (5385 + 996 bonus) = 2168247
7502 Diamonds (6252 + 1250 bonus) = 2516461
10478 Diamonds (8753 + 1725 bonus) = 3524947
15004 Diamonds (12504 + 2500 bonus) = 5032920
17980 Diamonds (15005 + 2975 bonus) = 6041408
22506 Diamonds (18756 + 3750 bonus) = 7549381
25482 Diamonds (21257 + 4225 bonus) = 8557868
30008 Diamonds (25008 + 5000 bonus) = 10065841
32984 Diamonds (27509 + 5475 bonus) = 11074328
37510 Diamonds (31260 + 6250 bonus) = 12582302
# Pass dan pack
Weekly Elite Pack = 19837
Weekly Diamond Pass = 43100
Weekly Diamond Pass 2x = 86198
Monthly Elite Pack = 98613
Weekly Diamond Pass 3x = 129297
Weekly Diamond Pass 4x = 172396
Twilight Pass = 215176
Weekly Diamond Pass 5x = 215495`},

{id:'mlph', nama:'Mobile Legends PH', oleh:'Region Philippines', jenis:'Games', motif:'gem', warna:'pink',
 kolom:['angka|uid|User ID|12345678','angka|zone|Server|2201'], bantuan:'Khusus akun region Filipina. Angka di dalam kurung pada profil adalah Server.', item:`
# Diamonds
5 Diamonds = 1673
11 Diamonds (10 + 1 bonus) = 3266
22 Diamonds (20 + 2 bonus) = 6530
56 Diamonds (51 + 5 bonus) = 16326
112 Diamonds (102 + 10 bonus) = 33083
223 Diamonds (203 + 20 bonus) = 66163
336 Diamonds (303 + 33 bonus) = 99245
570 Diamonds (504 + 66 bonus) = 165410
1163 Diamonds (1007 + 156 bonus) = 330819
2398 Diamonds (2015 + 383 bonus) = 652972
6042 Diamonds (5035 + 1007 bonus) = 1654097
# Top up pertama
100 Diamonds (50 + 50 bonus) = 16525
300 Diamonds (150 + 150 bonus) = 48963
500 Diamonds (250 + 250 bonus) = 81381
1000 Diamonds (500 + 500 bonus) = 164750
# Pass dan pack
Diamond Pass = 15983
Weekly Elite Pack = 16525
Weekly Diamond Pass = 33561
Monthly Elite Pack = 81381
Twilight Pass = 164750`},

{id:'sm', nama:'Sausage Man', oleh:'XD Entertainment', jenis:'Games', motif:'candy', warna:'pink',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
61 Candies = 13316
186 Candies = 40705
318 Candies = 68093
1378 Candies = 272974
2118 Candies = 407192
3548 Candies = 680316
7108 Candies = 1363508`},

{id:'df', nama:'Delta Force', oleh:'Garena', jenis:'Games', motif:'coin', warna:'green',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
18 Delta Coins = 4504
30 Delta Coins = 7610
60 Delta Coins = 15112
300 Delta Coins = 77033
420 Delta Coins = 110555
680 Delta Coins = 153930
1280 Delta Coins = 303335
1680 Delta Coins = 382482
3280 Delta Coins = 769863
6480 Delta Coins = 1509281
12960 Delta Coins = 3481635
19440 Delta Coins = 5222652`},

{id:'afk', nama:'AFK Journey', oleh:'Farlight', jenis:'Games', motif:'crystal', warna:'gold',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
# Dragon Crystals
21 Dragon Crystals (20 + 1 bonus) = 16156
126 Dragon Crystals (120 + 6 bonus) = 79769
294 Dragon Crystals (280 + 14 bonus) = 160545
588 Dragon Crystals (560 + 28 bonus) = 332197
1554 Dragon Crystals (1480 + 74 bonus) = 806765
3150 Dragon Crystals (3000 + 150 bonus) = 1614539
# Paket
Esperia Monthly Classic Gazette = 79769
Esperia Monthly Premium Gazette = 251420
Growth Bundle = 483655`},

{id:'la', nama:'LifeAfter', oleh:'NetEase', jenis:'Games', motif:'coin', warna:'steel',
 kolom:['teks|uid|ID|'], bantuan:DIPROFIL, item:`
65 Credits = 15568
330 Credits = 73511
558 Credits = 112428
1108 Credits = 230333
2268 Credits = 461243
3468 Credits = 720691
5768 Credits = 1138691
7768 Credits = 1527864`},

{id:'val', nama:'Valorant', oleh:'Riot Games', jenis:'PC game', motif:'aim', warna:'pink',
 kolom:['riot|uid|Riot ID|Nama#TAG'], bantuan:'Tulis Riot ID lengkap dengan tagar di belakangnya.', item:`
475 VP = 55481
950 VP = 110936
1000 VP = 110936
1475 VP = 166390
2000 VP = 221844
2525 VP = 277297
3050 VP = 332752
3650 VP = 385234
4100 VP = 443659
4650 VP = 496142
5350 VP = 553576
5825 VP = 609030
6350 VP = 664485
7400 VP = 775392
8990 VP = 938782
10700 VP = 1107125
11475 VP = 1143763`},

{id:'pb', nama:'Point Blank', oleh:'Zepetto', jenis:'PC game', motif:'aim', warna:'blue',
 kolom:['teks|uid|ID akun|'], bantuan:'Tulis ID yang dipakai untuk masuk ke game, tanpa password.', item:`
1200 PB Cash = 9431
2400 PB Cash = 19182
6000 PB Cash = 46919
12000 PB Cash = 94276
24000 PB Cash = 191742
36000 PB Cash = 287597
60000 PB Cash = 479306`},

{id:'rbx', nama:'Roblox', oleh:'Roblox Corporation', jenis:'Voucher', motif:'card', warna:'steel',
 tukar:'Tukarkan kode di roblox.com/redeem setelah masuk ke akunmu.', item:`
# Gift card
Gift Card Rp50.000 = 52366
Gift Card Rp65.000 = 66125
Gift Card Rp100.000 = 101732
Gift Card Rp200.000 = 203463
Gift Card Rp500.000 = 508656
# Robux
800 Robux = 176751
2000 Robux = 441143
4500 Robux = 980524
10000 Robux = 1992254`},

{id:'gplay', nama:'Google Play', oleh:'Voucher Indonesia', jenis:'Voucher', motif:'card', warna:'green',
 tukar:'Tukarkan kode di Play Store: foto profil, Pembayaran & langganan, Tukarkan kode.', item:`
Rp5.000 = 5299
Rp10.000 = 10597
Rp16.000 = 16955
Rp20.000 = 21194
Rp35.000 = 37089
Rp49.000 = 51924
Rp50.000 = 52985
Rp65.000 = 69303
Rp79.000 = 83714
Rp100.000 = 105966
Rp129.000 = 136698
Rp150.000 = 158951
Rp159.000 = 168488
Rp249.000 = 263857
Rp329.000 = 348631
Rp399.000 = 422807
Rp500.000 = 529834
Rp649.000 = 687723
Rp1.000.000 = 1059666
Rp1.299.000 = 1376505
Rp1.500.000 = 1548931
Rp1.599.000 = 1694406`},

{id:'steam', nama:'Steam Wallet (IDR)', oleh:'Voucher', jenis:'Voucher', motif:'card', warna:'blue',
 tukar:'Tukarkan kode di store.steampowered.com/account/redeemwalletcode.', item:`
Rp6.000 = 6537
Rp8.000 = 8568
Rp12.000 = 12798
Rp45.000 = 47979
Rp60.000 = 63986
Rp90.000 = 95980
Rp120.000 = 127973
Rp250.000 = 266943
Rp400.000 = 426908
Rp600.000 = 639714`},

{id:'psn', nama:'PSN Voucher (Indonesia)', oleh:'PlayStation Store', jenis:'Voucher', motif:'card', warna:'violet',
 tukar:'Khusus akun PSN region Indonesia. Tukarkan kode di PlayStation Store.', item:`
Rp100.000 = 102708
Rp200.000 = 202181
Rp225.000 = 228738
Rp300.000 = 308125
Rp600.000 = 616250
Rp1.000.000 = 1027084
Rp1.500.000 = 1540625`},

{id:'mc', nama:'Minecraft', oleh:'Mojang Studios', jenis:'Voucher', motif:'cube', warna:'gold',
 tukar:'Tukarkan kode di minecraft.net/redeem setelah masuk ke akunmu.', item:`
1720 Minecoins = 213532
Minecraft (PC/Mac) = 403473
3500 Minecoins = 449759`},

{id:'pln', nama:'Token PLN', oleh:'Listrik prabayar', jenis:'PLN', motif:'bolt', warna:'gold',
 kolom:['meter|meter|Nomor meter|12345678901'], bantuan:'11 atau 12 angka, tertulis di meteran listrik.', item:`
Token Rp20.000 = 23079
Token Rp50.000 = 54648
Token Rp200.000 = 212414
Token Rp500.000 = 527079`},

{id:'tsel', nama:'Telkomsel', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'red', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5757
Pulsa 15.000 = 15798
Pulsa 20.000 = 21104
Pulsa 25.000 = 26219
Pulsa 30.000 = 31248
Pulsa 35.000 = 36593
Pulsa 40.000 = 41580
Pulsa 45.000 = 46838
Pulsa 50.000 = 51996
Pulsa 55.000 = 57168
Pulsa 60.000 = 62333
Pulsa 70.000 = 72663
Pulsa 75.000 = 77286
Pulsa 80.000 = 82992
Pulsa 85.000 = 88157
Pulsa 90.000 = 93322
Pulsa 95.000 = 98487
Pulsa 100.000 = 104108
Pulsa 150.000 = 156503
Pulsa 200.000 = 209003
Pulsa 300.000 = 313210
Pulsa 500.000 = 522160
# Data TikTok
Ketengan TikTok 1 GB 1 hari = 7167
Ketengan TikTok 1 GB 3 hari = 10590
Ketengan TikTok 2 GB 3 hari = 16722
Ketengan TikTok 3 GB 7 hari = 27563
Ketengan TikTok 5 GB 30 hari = 40032
Ketengan TikTok 10 GB 30 hari = 65389
# Data WhatsApp
Internet WhatsApp 1 GB 1 hari = 8248
Internet WhatsApp 2 GB 3 hari = 16722
Internet WhatsApp 1 GB 7 hari = 20502
Internet WhatsApp 2 GB 7 hari = 22654
Internet WhatsApp 5 GB 30 hari = 40032
# Data Mini
Data Mini 1 GB 1 hari = 9009
Data Mini 3 GB 1 hari = 10422
Data Mini 1 GB 3 hari = 11876
Data Mini 2 GB 3 hari = 13467
Data Mini 5 GB 7 hari = 26613
Data Mini 5 GB 3 hari = 48012
Data Mini 10 GB 7 hari = 67116
# Data Malam
Data Malam 5 GB 7 hari = 15157
# Data Flash
Data Flash 1 GB 30 hari = 18596
Data Flash 2 GB 30 hari = 35412
Data Flash 3 GB 30 hari = 40399
Data Flash 7 GB 30 hari = 45702
Data Flash 4 GB 30 hari = 55992
Data Flash 5 GB 30 hari = 66492
Data Flash 6 GB 30 hari = 72267
Data Flash 8 GB 30 hari = 76992
Data Flash 10 GB 30 hari = 94842
Data Flash 15 GB 30 hari = 97440
Data Flash 25 GB 30 hari = 144690
Data Flash 50 GB 30 hari = 178290
Data Flash 75 GB 30 hari = 201963
Data Flash 100 GB 30 hari = 239217
# Data Game
GamesMAX Unlimited Play Silver Free Fire = 25788
GamesMAX Unlimited Play Silver Mobile Legends = 26051`},

{id:'axis', nama:'Axis', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'violet', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6457
Pulsa 10.000 = 11707
Pulsa 15.000 = 16086
Pulsa 25.000 = 26576
Pulsa 30.000 = 31842
Pulsa 40.000 = 42336
Pulsa 50.000 = 52841
Pulsa 100.000 = 105104
Pulsa 150.000 = 157947
Pulsa 200.000 = 210447
Pulsa 300.000 = 315447
Pulsa 500.000 = 525447
# Data
Data 500 MB 30 hari = 6657
Data Mini 1 GB 5 hari = 13498
Data 5 GB 30 hari = 40294
Data 12 GB 30 hari = 53157`},

{id:'xl', nama:'XL', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'blue', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6457
Pulsa 10.000 = 11707
Pulsa 15.000 = 16081
Pulsa 25.000 = 26576
Pulsa 30.000 = 31842
Pulsa 40.000 = 42336
Pulsa 50.000 = 52841
Pulsa 60.000 = 63336
Pulsa 70.000 = 73836
Pulsa 80.000 = 84336
Pulsa 90.000 = 94836
Pulsa 100.000 = 105104
Pulsa 150.000 = 157947
Pulsa 200.000 = 210447
Pulsa 300.000 = 315447
Pulsa 500.000 = 525447
# Data
Data 1 GB 30 hari = 8558
Data 2 GB 30 hari = 15047
Data 3 GB 30 hari = 22549
Data 4 GB 30 hari = 29899
Data 5 GB 30 hari = 37218
Data 6 GB 30 hari = 50794
Data 7 GB 30 hari = 59194
Data 8 GB 30 hari = 67594
Data 9 GB 30 hari = 75994
Data 10 GB 30 hari = 84394
Data 30 GB 30 hari = 105342`},

{id:'isat', nama:'Indosat', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'gold', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5550
Pulsa 10.000 = 12353
Pulsa 15.000 = 16827
Pulsa 20.000 = 22229
Pulsa 25.000 = 27458
Pulsa 30.000 = 32540
Pulsa 40.000 = 42242
Pulsa 50.000 = 52584
Pulsa 60.000 = 62927
Pulsa 70.000 = 73269
Pulsa 80.000 = 83612
Pulsa 90.000 = 94054
Pulsa 100.000 = 101667
Pulsa 150.000 = 156240
Pulsa 200.000 = 207953
Pulsa 250.000 = 259786
Pulsa 300.000 = 311499
Pulsa 400.000 = 414924
Pulsa 500.000 = 518632
# Data 30 hari
Data 1 GB 30 hari = 7133
Data 2 GB 30 hari = 19751
Data 3 GB 30 hari = 18333
Data 4 GB 30 hari = 23872
Data 5 GB 30 hari = 29794
Data 6 GB 30 hari = 43056
Data 7 GB 30 hari = 42573
Data 8 GB 30 hari = 47476
Data 9 GB 30 hari = 53367
Data 10 GB 30 hari = 59247
Data 30 GB 30 hari = 191442
# Freedom Internet 28 hari
Freedom Internet 3 GB = 32193
Freedom Internet 5,5 GB = 34388
Freedom Internet 10 GB = 40530
Freedom Internet 16 GB = 61215
Freedom Internet 18 GB = 74603
Freedom Internet 25 GB = 90258
Freedom Internet 42 GB = 121800
Freedom Internet Sensasi 100 GB = 125817`},

{id:'sf', nama:'Smartfren', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'pink', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 5541
Pulsa 10.000 = 10776
Pulsa 15.000 = 16029
Pulsa 20.000 = 21258
Pulsa 25.000 = 26476
Pulsa 30.000 = 31742
Pulsa 35.000 = 36897
Pulsa 40.000 = 42147
Pulsa 45.000 = 47397
Pulsa 50.000 = 52647
Pulsa 55.000 = 57892
Pulsa 60.000 = 63142
Pulsa 65.000 = 68387
Pulsa 70.000 = 73537
Pulsa 75.000 = 78787
Pulsa 80.000 = 84037
Pulsa 85.000 = 89277
Pulsa 90.000 = 94500
Pulsa 95.000 = 99682
Pulsa 100.000 = 104922
Pulsa 150.000 = 157915
Pulsa 200.000 = 210415
Pulsa 300.000 = 315415
Pulsa 500.000 = 525415
# Data volume
Data YouTube 10 GB 7 hari = 18176
Volume 6 GB 7 hari = 18354
Volume 11 GB 30 hari = 37748
Volume 20.000 = 35868
Volume 30.000 = 43707
Volume 60.000 = 72267
Volume 100.000 = 112534
# Unlimited harian
Unlimited 1 GB per hari, 7 hari = 21315
Unlimited 1 GB per hari, 14 hari = 40137
Unlimited 700 MB per hari, 28 hari = 68277
Unlimited 2 GB per hari, 28 hari = 95209
Unlimited 3 GB per hari, 28 hari = 126893`},

{id:'tri', nama:'Tri', oleh:'Pulsa & Data', jenis:'Pulsa & Data', motif:'sim', warna:'steel', kolom:HP, item:`
# Pulsa
Pulsa 5.000 = 6426
Pulsa 10.000 = 11619
Pulsa 15.000 = 16743
Pulsa 20.000 = 21840
Pulsa 25.000 = 27012
Pulsa 30.000 = 32251
Pulsa 40.000 = 41691
Pulsa 50.000 = 51786
Pulsa 60.000 = 62082
Pulsa 70.000 = 72272
Pulsa 80.000 = 82504
Pulsa 90.000 = 92689
Pulsa 100.000 = 102900
Pulsa 200.000 = 207025
Pulsa 500.000 = 516040
# Data
Data Mini 1 GB 5 hari = 6841
Data Mini 2 GB 5 hari = 12170
Data Mini 1,5 GB 7 hari = 13073
Data 3 GB 30 hari = 19688
Data 5 GB 30 hari = 31868
Data 10 GB 30 hari = 63368
Data 15 GB 30 hari = 65023
# AlwaysOn
AlwaysOn 1,5 GB = 25736
AlwaysOn 2,5 GB = 31380
AlwaysOn 6 GB = 33955
AlwaysOn 10 GB = 62914
AlwaysOn 12 GB = 62914`},

{id:'vidio', nama:'Vidio', oleh:'Streaming', jenis:'Entertainment', motif:'play', warna:'pink',
 kolom:['hp|hp|Nomor HP akun Vidio|081234567890'], bantuan:'Nomor yang terdaftar di akun Vidio kamu.', item:`
# 30 hari
Platinum 30 hari = 46743
Voucher Platinum 30 hari = 46723
Voucher Diamond Mobile 30 hari = 49187
Platinum Extra 30 hari = 65787
Ultimate Mobile 30 hari = 109932
Ultimate Disney+ All Screen 30 hari = 206016
# 3 bulan
Platinum 3 bulan = 114261
Platinum Extra 3 bulan = 161870
Ultimate Mobile 3 bulan = 248429
Ultimate Disney+ All Screen 3 bulan = 478682
# 1 tahun
Platinum 1 tahun = 344513
Voucher Platinum 1 tahun = 341463
Platinum Extra 1 tahun = 478682
Ultimate Mobile 1 tahun = 824926
Ultimate Disney+ All Screen 1 tahun = 1487983`},

{id:'tiktok', nama:'TikTok Coin', oleh:'Gift card LIVE', jenis:'Entertainment', motif:'coin', warna:'ice',
 tukar:'Tukarkan kode di tiktok.com/coin/redeem setelah masuk ke akunmu.', item:`
80 Coins (Rp20.000) = 21018
210 Coins (Rp50.000) = 52547
400 Coins (Rp100.000) = 105091
800 Coins (Rp200.000) = 210181
2040 Coins (Rp500.000) = 525454
4100 Coins (Rp1.000.000) = 1050907`},

{id:'lita', nama:'Lita', oleh:'Lita Coins', jenis:'Entertainment', motif:'coin', warna:'violet',
 kolom:['teks|uid|ID|'], bantuan:'ID ada di halaman profil aplikasi Lita.', item:`
300 Lita Coins = 41104
600 Lita Coins = 82207
1000 Lita Coins = 136033
2000 Lita Coins = 272068
5000 Lita Coins = 680169
10000 Lita Coins = 1359360`}
];
