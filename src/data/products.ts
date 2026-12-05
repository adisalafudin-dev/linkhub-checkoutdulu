import type { Product } from "@/types/product";

/* ============================================================
   DATA PRODUK — EDIT DI SINI
   - id       : mengikuti row_id dari daftar produk
   - price    : angka (rupiah), kategori badge & tab otomatis dari harga
                (untuk rentang harga, digunakan harga terendah)
   - category : opsional (otomatis fallback ke "Lainnya" jika kosong)
   - image    : URL gambar produk
   - shopeeUrl: link affiliate Shopee kamu
   ============================================================ */
export const PRODUCTS: Product[] = [
  {
    id: 101,
    name: "Kapal Api Super, 10Pcs",
    price: 14450,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztg-mtopkv9b8ykmd2@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/3LSALz7WgN",
  },
  {
    id: 102,
    name: "TERMURAH PAYUNG MAGIC 3D LIPAT",
    price: 25000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7ra0s-mck739czxprsfd@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/1gJwfL96Ox",
  },
  {
    id: 103,
    name: "NICEFUSE Smartwatch S12&11 PRO MAX",
    price: 128000,
    category: "Gadget",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wr-mphr7wijqd4waf@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7KyJPitlhz",
  },
  {
    id: 104,
    name: "LOUIS ARTHUR Tumbler Stainless Steel 304",
    price: 68079,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-82585-mrv2peqyqi2o31.webp",
    shopeeUrl: "https://s.shopee.co.id/5fq5QdGayE",
  },
  {
    id: 105,
    name: "JAS HUJAN SETELAN PRIA WANITA BY SENWIL BAHAN PVC 0.25",
    price: 41250,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-23010-f52ia9eh7qmvf0_tn.webp",
    shopeeUrl: "https://s.shopee.co.id/AAIYOtHyi1",
  },
  {
    id: 106,
    name: "JAS HUJAN JUMPSUIT ANAK LAKI-LAKI DAN PEREMPUAN",
    price: 56744,
    category: "Anak & Hobi",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-82251-mi71dn09f08z22_tn.webp",
    shopeeUrl: "https://s.shopee.co.id/AAIYOwbnof",
  },
  {
    id: 107,
    name: "Hiasan Rak Dinding 1 set hexagonal kayu jati belanda kamar tidur keren aesthetic pajangan ruang tamu menarik",
    price: 48000,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wk-mpd972uvn3ez2a@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/AUvZTRhvXc",
  },
  {
    id: 108,
    name: "Standing Mirror Oval Fullbody Kaca 30x120cm",
    price: 121103,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztp-mfdvkf4eyosud1.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1542975957/42372695695?affiliate_seller_voucher_token=3Yrr9Jdp5xnnwBXCKGCzYssQZdehMcv3Lrt2bJqUWDmD9&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAMh9z8927BP-Br4FppdOKmoOarALkFhRdZZ-WT6kBZC7nQ0-WD0xv7bI5g5hWKAenaG9-xn4q87HE9BgVQqmNpcGhlcnRleHTEmAAAAAzstUbo2lH2DFOd_r9VARII-mpyXIp9y-Ayl2D2mnzyiYUciizCJH8x8QPK87ejNujGyCaUJO7MNu7rYEbkWo2qjnsRaRupyjUpYtpLUUbdjxO30EFoMn_uXImFHa4vNodQAqMuE5PmLTsUHd_8RTGQZCAQYFGcQzjEWsTpf0uJ8U4QPYKAMXlR9VXI9N7YVdyVpw3K&lang=id&mmp_pid=an_11358362041&uls_trackid=579u1qn903fg&utm_campaign=id_8HIIeuAnWll&utm_content=----&utm_medium=affiliates&utm_source=an_11358362041&utm_term=fybjh3bykcsa",
  },
  {
    id: 109,
    name: "Meja Tamu Minimalis Aesthetic",
    price: 120900,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasj-m5oau9877m6u7d.webp",
    shopeeUrl:
      "https://shopee.co.id/product/226815403/27916742731?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElgAAAAz7QAjuNaOHFynHPmFB5JL1kA7bkYskQmfCdGWTABcFtsLh-pWgSZUsMxWPMvmMIfdcZckLF4XXhzp0Lg-XmzmE8PSz9OoPPqQY-rflhtEYx27ONExJUXyo7xpK6EtClpJKv0jS2pPF49aXOBGGXc3msrTIPU-RKQ3JiSLnN6tyMH5Psy2CoRvAzs-5x_blcmxaZA&lang=id&mmp_pid=an_11358362041&uls_trackid=579u219e03r8&utm_campaign=id_5KI7KrOKk6z&utm_content=----&utm_medium=affiliates&utm_source=an_11358362041&utm_term=fybjnfxpdm11",
  },
  {
    id: 110,
    name: "Meja TV Gantung Minimalis Aesthetic",
    price: 394000,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztp-mqkump2xfcwccd@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/443547596/41810473236?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElgAAAAz_giUMe6ihNkS5wFPBpleSPB6_psMn31hi5wOywN-jjdZXc7lNGraBpAVZhfHWUKbtSV3WrgE_ox54r67hWLq_eHOHZvR4hofbMSgG3jQaE15KaiyhDawiw-nce6LggaNSxqQM9nSHIrBYOVXG99gf-jc0WW1gbSUIW4qJd_R9t8ivBD-OykK6PcxIuFz8mA6DGQ&lang=id&mmp_pid=an_11358362041&uls_trackid=579u26p203fn",
  },
  {
    id: 111,
    name: "Stool Bulat Ottoman Salur Jaha Furniture",
    price: 450000,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wq-mojdlapur11cce@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/94087106/7092922065?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEkgAAAAxX2HZTE8Vn7ptYz9A0VkqSRPBSSYp3Jhsip2cujr713KblNEciuh5qPD8sVS7AXAjIci5I8Mhm6KnWSX1eZvDAvQNHhNh6jCzKFhp2X5_aJtbyLuT28h0R-pZufB_PK49w04VgqRKagI41s9FH5JfibhbnJF7xeXmzUVNrrQK_GsxaADWS88CO5vMJu2uw&lang=id&mmp_pid=an_11358362041&uls_trackid=579u26ui05gi",
  },
  {
    id: 112,
    name: "SHELV Rak Dinding Minimalis (1 Set Isi 3)",
    price: 50250,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztd-msp7gbk8pzifd6@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/325308065/9912243178?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElAAAAAwglXejkWyZQwRKZqhNCDTqrBQv2H-KQPhNTZhUcsDzs8hY1verY0dQdJd8f-IRD-YI3RwERYrEsq6rLpVlGPCH3PtvXexDrtpSZcGFFCi3J4_OhOG1YpxvebRrL6CJCsl7mJFgxhnfJU6gAxn1rLZjpWXRo0iTxa_uhPrc55xCAHgCxgQhFPn3dvpeIj7pocE&lang=id&mmp_pid=an_11358362041&uls_trackid=579u273202i2",
  },
  {
    id: 113,
    name: "Aescrafy Cermin Dinding Frame Bulat",
    price: 156950,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224r-mi5x7q02bsoxbe@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/857136196/25765272260?affiliate_seller_voucher_token=3Yrr9Jdp5hCpwXWhYAAcNGLMuAhH86LWmUZZCk4bW58cf&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAMh9z8927BP-Br4FppdOKmoOarALkFhRdZZ-WT6kBZC7nQ0-WD0xv7bI5g5hWKAenaG9-xn4q87HE9BgVQqmNpcGhlcnRleHTElgAAAAyjGf6LACSS04W0obMt4TmfcluNE0Fpxu7ySyFr-LxXiqXR3vxWdLZmS9mQyQsm-79ZreLMeBy5X45UKUR_LdtMxCud_UNcBLS5DuQ16dli6eAX23TE5cTYw4Lu0RVWKZR_6XIJPBg94ugstvxL9SxGW8a2pjA2gOOpM-yP9MYrnop3yxOkl3jY_payiSIWlHwYBg&lang=id&mmp_pid=an_11358362041&uls_trackid=579u278602fn",
  },
  {
    id: 114,
    name: "Lampu Meja LED Aesthetic Korea (USB)",
    price: 22850,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7r98x-lw2atr7403gtd4@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1065941344/27001632278?affiliate_seller_voucher_token=3Yrr9Jdp5hGL8fK7P1KiYsZciYU3q91AYWee41pb8idPV&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAzveAdYBg7b1EI9YTly0GE5kmVtfUX2p-soHHKuhTJySH18oAco8UUBNu5vdo1rGdkgwqs7nFoQTIBU2cRT7KKwRAkPKLQ-1jyn0Bo2MTUVyGmnRSkse20lwLsBljLvwoZYNAR-shKxL0QOBZz3v2NaEk4IHHBq-GQSPHKWBFMQv5vzS7oruWWAGJn0LKyixTd1oTB5&lang=id&mmp_pid=an_11358362041&uls_trackid=579u27dp03i2&is_from_login=true",
  },
  {
    id: 115,
    name: "Gorden Jendela Minimalis Blackout",
    price: 91000,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztj-mu5oypaj52pzfc@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/37307354/6918157064?affiliate_seller_voucher_token=aVxzciR8PrwSboAnRrYGSpyp24k5BSsSpQKqZbP1HEo&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEkgAAAAwptN5KzYLIXsVR-8kJvqDzAxr3g3jyoTQzGas0_YEUBDPAMkoD1FSKEqpJdx3GQ1zVzTEjiVBYgtaArJPf1endS20_C6RnXBxrPjo6YbY3mUSxuwLbxDZDxVBnqb0D39gkvwjikwBTZJBQT0ptMGluyzNbzLTbYXFZz5ehSGZtGlhmRLQHsVHHBoZn3e5o&lang=id&mmp_pid=an_11358362041&uls_trackid=579u27jf01fn",
  },
  {
    id: 116,
    name: "JIQILE Mainan Anak Mobil Dinosaurus (Free 6/12 Mobil)",
    price: 153000,
    category: "Anak & Hobi",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rbk1-m96r9q2spo9907@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1451033038/28835498092?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAwWf3diOTSr4KzKHhYM5O2H3h8YSbPIh0udW9pl1ThJAlaQLdvry2TR5rzxHuFMWjgkm8sFxbqbVAvvR1rigfQyKy5ytdFI4yxxycVldPzZ76q9WOuISWxFia5n-zBZLKZ7GA902dAgW8C4lz0DzUNGRRVf7EFqRinweZ0a0w-8q6-woxNi0Rs9P7FnD7iw-F9ghO1S&lang=id&mmp_pid=an_11358362041&uls_trackid=579u284b01gi",
  },
  {
    id: 117,
    name: "Mini Football Board Game (Meja Sepak Bola Anak)",
    price: 129000,
    category: "Anak & Hobi",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-82250-mftpdj49k559d0@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/521762605/41124122606?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElgAAAAzSa3ni5Baze20HGqgM51R_Jek05sMIZBbRNnUuqKtIdYC4v8VOBVlMebsoCign-lZaK1_pMuse0F9mq5asfWMsQ-mid64whKr8osSQvPwVq4kSRpUYg71ZUG41IeNj2BiRjxbLqj0jKJu0lNkiZl8tBzLiZQEEP542VG-2nE4hh9ezHWrCe4MCqpB7AsquRYyOFA&lang=id&mmp_pid=an_11358362041&uls_trackid=579u28e800i2",
  },
  {
    id: 118,
    name: "Topi Rimba Katun Ripstop Born To Camp",
    price: 35000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7r992-lzt6phokrqcg4b.webp",
    shopeeUrl:
      "https://shopee.co.id/product/405817879/25385702137?affiliate_seller_voucher_token=3Yrr9Jdp5hCoLMg8qVpKa2Yv7keRr7gZyGSrNEBVXucxX&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAMh9z8927BP-Br4FppdOKmoOarALkFhRdZZ-WT6kBZC7nQ0-WD0xv7bI5g5hWKAenaG9-xn4q87HE9BgVQqmNpcGhlcnRleHTElgAAAAyITbXx7oo3zjB0kObM04lwThFv489DTFYigcwELjqDmWT4674AkgexK4XXMRIKieo8JpYgOoIgxBCMBkGI-TXEmvMhdjF2CdfOhBjS2SO2miMhZe5uTKTh0Dhf9C2a1new2GImMvnYYbKuARfwQeFccDAaP6uDnfzJkXfwcRJK6Au8ivGCZm6E39oYFvc0c_m4FA&lang=id&mmp_pid=an_11358362041&uls_trackid=579u28kt00i2",
  },
  {
    id: 119,
    name: "MeetBabe Squishy Dumpling Bakpao 5.5cm Blind Box",
    price: 34800,
    category: "Anak & Hobi",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztp-mv00am9elw5l8c@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1916391222/43583745810?affiliate_seller_voucher_token=3Yrr9Jdp5xpakUT7GdsH5aZSK8dhWmscyqfTTT1Simoio&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAwbyNjdBn9853PfhB4me-rqOE6nGZmifRKMAvEIReBkMiSsNt8sHKf2vJwIZ0U_j6upJ52Yr8Os8s-I9OdvB4ke22Tb4wpzQT9gzo2vQUeo7hiALdy9zY0yIUOrUG48sLJetuLnicKr1uzM8l8CBedaK9-G54ZmT5ilNC33sg1mCa9RFptgQL9-0KeZI69aukwUPm0D&lang=id&mmp_pid=an_11358362041&uls_trackid=579u297s00gi",
  },
  {
    id: 120,
    name: "TOYBEBE Nailong Helm Mini LED Pajangan Motor",
    price: 19200,
    category: "Otomotif",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rbk0-ma3n5pmd9q9f6f.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1477079030/43301754003?affiliate_seller_voucher_token=3Yrr9Jdp5xpZw4uLZGfhbAPiBsvCSxRgfKDch2ZLREQ4o&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAyHg7Wa5F-H_2apVuEtc59n3XVVS7UssflH8rAN3ZWV6bhtKcLrvd-EYgdCUGd_nlhxInp_Bw1TFoED-FOaib4wjKNLMT8l_GY8xzVL7-z4UhgQf-SRv77f69tQFTqDkWDFNEvVWScrvoz171gvNaMsv3gBhuRfz22RXq-Zk4g0cbk_1yuZ_5FZ3r04bEDBhvTRDlwT&lang=id&mmp_pid=an_11358362041&uls_trackid=579u29k504eh",
  },
  {
    id: 121,
    name: "UBY Tas Selempang Wanita Croco Rossa",
    price: 36900,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wn-mnz7x9e28dfseb.webp",
    shopeeUrl:
      "https://shopee.co.id/product/13085098/54910152924?affiliate_seller_voucher_token=3Yrr9Jdp66h3fxRXUVcskrbkRkh4E8rJXUaWuHASafSab&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElAAAAAxh95adzwktPjatRG5eap5r8Zy8uPGKCUhJv6wPKoc63jAfgq9bFIrcliM2e0_E9e2YxOfnzOkK7sF-hXO41fCYu3vRCUpNvziDVj_KT--cNYVdx7Oz3_A0FvEaZbmtjKtUx1d28J9HASY-bNWUNSoLBWZf2dz_TcJjzFJSZQUwI86PgG1bNItY1ClygFJkNoo&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2a0806i2",
  },
  {
    id: 122,
    name: "FAITH FOOTWEAR Sepatu Bola Junior Spider White Pink",
    price: 127050,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224u-mhk4ovb8xqf5b1@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1526470966/29485270038?affiliate_seller_voucher_token=3Yrr9Jdp5hKumnwMnjvjp1qYqk8Ynnqh6UWbbrKpVFPRh&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAyh_ek7O_QKOEF4SMhHHzlp_tdSMQdyBHOVOS8s7t_F9XVIAm4y_ZiA9RnUe0uHMkDc_IZsFeuRg8okZbqmYT5SRwjMdl61o4vmqnsv8vbUVv-PX9EPYNN-JD3kmzlEAlgySURr4uPy-3_8Hrk0AaJIAmmnIlkVbNmIVTneEzofYqSIQuWbIi4Xq9qX-dO3xlhDampM&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2a7302fn",
  },
  {
    id: 123,
    name: "BIOAQUA SymWhite 377 Skincare Set Lengkap (BPOM)",
    price: 91900,
    category: "Skincare",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7ra0u-mb7sd94cz9t79c@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/297682305/21874356085?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElgAAAAz76gulk1UlT_fihtspsCacvORZnH5YjCwzI8ZSPnHjCnWnUPFx3TnUPPKiA7l0fZmvlZGHETv27EwU4L4MhPWz7rw5cxLBfNAkMMQ61Nig2tEwu08EDP0CBG_4gqsrMiVoAPEQwU-36V6w8nb5EtDNovqLOe3US-nAkal8hXR3YB1gRaVFTtfLxVBAupersL_lTA&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2aik04gi",
  },
  {
    id: 124,
    name: "BRENVIX Paket 3 Pcs Kaos Olahraga Dry Fit (S–5XL)",
    price: 114900,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztq-mtubu0osvo5f8b@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1679748558/42427737375?affiliate_seller_voucher_token=3Yrr9Jdp5xnoL4no8rejzR1T1wMFAmJ9NdSh3zsmxEhG3&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAyDmA43BFBOpxtV336_DbiEBkwSOoIlto4vSdHUBnLQZXZYyLp-qzyxlkSv2j23ZsxlmxBT_HVqoGG5WLR6SQ52QdmpnflJIFDP5w4TD7eLRB-zAJbHN_XxhXj4SUtQtpa3GdEZzFUepSovOFwt4tHRHpGJrGJCzYlDXOE1JaDAu7XHYMb3fg2ZuyXJaz-7hMJyLTX0&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2asa05fn",
  },
  {
    id: 125,
    name: "ASADTSU Jas Hujan Setelan Dewasa Muat Ransel",
    price: 253500,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rbkc-m9e3qj9kjmsd33.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1006238745/22043913571?affiliate_seller_voucher_token=3Yrr9Jdp5h7T6QRtvuRAAYAbE4bxmmnSciBXiwUFh9Tqy&exp_group=rollout&exp_info=tt_aV9o2pbr&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAwgQWTWoxv3BlBEPtO10t5N3S4uvBT9iXImS59Z-T13bL_7bxqeYtk42bD0otdrB3K3UeZ2NcNr4KhFtavJLZfS7cZF6mYo4LtOUI7-fgfKkcMQvWdC3mGcod4Nt6SsRaHVltVX6t1WHvTZAO2Xs0xvHegnhX9zIwA_H-UF1MoBdBzpbfluN7bAIWn1zpAPszNGe6Lu&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2bcf04gi",
  },
  {
    id: 126,
    name: "EVO Motor Injector Cleaner",
    price: 35500,
    category: "Otomotif",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztc-mr1cg000qosia6@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/226988747/3633599460?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTElAAAAAxQuqB66QH02yMBz2Mk8NwlvAnpqj-DhTgS2To1mk8WF03bMjj_0taO1PYz0DhOpzlO8eeT8egSrROb45kt31DB9UrT8ADMgqd4ex6u6NcEjgwn4PiQN8NiyW2GtAe5hAiUk8wAaIMVNri9c9Ehiq40HoyATwtC0xEta4AMgrIGayeOsH87Q7wS3tt7N4ikhp8&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2blv05i2",
  },
  {
    id: 127,
    name: "JOODUTP Filter Kran Air Kain (Isi 10 Pcs)",
    price: 9300,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-823oo-mp09zkecok5r7d@resize_w450_nl.webp",
    shopeeUrl:
      "https://shopee.co.id/product/1414571451/24748209954?affiliate_seller_voucher_token=3Yrr9Jdp5hB3vpasnuMxgSTMABubnGnmr36FKMnCJPKps&exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmAAAAAz4Gyy4SuFc14pMUmYbOLHo_WnQE8MKD_jL3hTqhoTjOblqqGND98Knw4wuzZGMvdycwFNJEJQCzjmbH5RTY5csw6FzrfDrWDfk2-oqW3j_Cb0zsviyJgVixy35kX66i6mawpg69pGEgkSiVHfQGY3bzBINl0TkCDm3_upOkAiypz4U5yY5kpv08DQQba3Umj2Kg0wc&lang=id&mmp_pid=an_11358362041&uls_trackid=579u2bs302fn",
  },
];
