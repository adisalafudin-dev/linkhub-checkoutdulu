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
  {
    id: 128,
    name: "Setelan Baju Olahraga Wanita Muslimah One Set Sport Senam GYM Kaos Set Celana Panjang Bahan Combed",
    price: 370770,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wk-morqvjkf9ma54c@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/2VtqpIgktF",
  },
  {
    id: 129,
    name: "Atasan Olahraga Wanita Polo Shirt Kerah Ziper Baju Gym Pilates Golep Fitness Tennis Aesthetic Slimfit",
    price: 47000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztd-msxkjcgj7g1t84.webp",
    shopeeUrl: "https://s.shopee.co.id/2BH0Ql5dcg",
  },
  {
    id: 130,
    name: "Celana dalam wanita bahan katun tua berkualitas SIZE Jumbo M L XL 3L 4L",
    price: 19000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztm-mrdw70i5lx50f5@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/8fUUAk3FjE",
  },
  {
    id: 131,
    name: "Pembersih Lantai Kuat -Sabun Pel Cair Pembersih Lantai 500ml",
    price: 37999,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wl-mmq2afwfrm6d8e.webp",
    shopeeUrl: "https://s.shopee.co.id/8fUUAlBRSl",
  },
  {
    id: 132,
    name: "Lipstik Batang Color Sensational Creamy Matte",
    price: 9990,
    category: "Kecantikan",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wq-mnfo86bq0d1c2a@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/4LLV0vBVXS",
  },
  {
    id: 133,
    name: "Mukena Katun Dewasa 2in1 Travel Mini Pouch Cantik & Modest dengan Material Micro Premium dan Pouch Mini Senada",
    price: 64000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224s-mk1xwhguazgo99@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/5qAIqqakoQ",
  },
  {
    id: 134,
    name: "Gehel Snack Mie Lidi Pedas Nikmat 200gr - Makanan Ringan,Cemilan,Jajanan Nostalgia",
    price: 15200,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7ra0k-mdqv5liwoztkab@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7pvNHILKH5",
  },
  {
    id: 135,
    name: "DOMPET KOIN KATAK KODOK NARUTO",
    price: 25199,
    category: "Anak & Hobi",
    image:
      "https://down-id.img.susercontent.com/file/846b9d0f0634c2ad1f36e146a463d9ad@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/8AYEpkosmZ",
  },
  {
    id: 136,
    name: "Kaos Polos Oversize Hitam Cotton 24s Washed Premium Distro",
    price: 52999,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134201-81ztk-mw78ot41iarv23.webp",
    shopeeUrl: "https://s.shopee.co.id/9zzyqsPFp7",
  },
  {
    id: 137,
    name: "Auleria One Set Motif Bunga London Printing Full Kancing Aktif",
    price: 160743,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztc-mr8y2co34xzbbb@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/6fjZTLNyvN",
  },
  {
    id: 138,
    name: "Bianca S-6XL Sleepwear Dress dan Kimono Bisa Jumbo",
    price: 154000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wq-mlztzw8xvf9ee5@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/60Tsg6e3PP",
  },
  {
    id: 139,
    name: "Lampu Tidur LED Api Ungun Kartun Dekorasi Kamar",
    price: 37000,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-82584-mw09lvwp7uo8eb@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7VIgSqPwqZ",
  },
  {
    id: 140,
    name: "Dress Satin Mini Deep V Silk (Baju Tidur Renda Pita)",
    price: 25850,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztm-mq8n2f7mmtceb1@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/8fUdqycgVG",
  },
  {
    id: 141,
    name: "Daster Wanita Motif Aesthetic Korean Style V-Neck",
    price: 144600,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zti-msrx2cqvsxkwf7@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/gSMKG0KHK",
  },
  {
    id: 142,
    name: "Laura Sleepwear Jumbo Dress Kimono Set (Black)",
    price: 197000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rash-m0e7xuwdts9o29@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/6L6j4e0jbh",
  },
  {
    id: 143,
    name: "HAURA Daster Wanita Motif Gradasi Spandek Rayon (S–XXL)",
    price: 121989,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztm-mtqua7eirrwg58@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/8fUdpkHPfD",
  },
  {
    id: 144,
    name: "Lampu Tidur Anak LED Silikon Kelinci (Night Lamp)",
    price: 16814,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-7rfht-m3czx5g6wxrb2d@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/2BHA2U9gHU",
  },
  {
    id: 145,
    name: "Home Dress Wanita Korean Style Motif Floral",
    price: 144600,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztc-msrx2cqvopvk55@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/5VXc0aSb4X",
  },
  {
    id: 146,
    name: "TES Twist Corn Rasa Jagung BBQ 500gr",
    price: 39500,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasb-m5czgt5aknoo56@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7pvWmr3LOi",
  },
  {
    id: 147,
    name: "YSZ Flawless Eraser Foundation Stick Waterproof",
    price: 24820,
    category: "Kecantikan",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224w-mh8xofp7rmz0ef@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/AAJRZ88L6U",
  },
  {
    id: 148,
    name: "Cemilan Seblak Campur Mix Pedas (Basreng, Kerupuk, Siomay)",
    price: 25000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasl-m3dhyk7ywuxs44@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/5qASP97doN",
  },
  {
    id: 149,
    name: "Sarikaya Pangsit Ekado Abon Ayam Premium (125gr–1kg)",
    price: 22000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasl-m5ic9mnetbkj8a@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/20xjq5MhvQ",
  },
  {
    id: 150,
    name: "WHY.LABELLE setelan baju tidur piyama katun Jepang dan katun Premium",
    price: 81600,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134201-81ztg-mteyy3ku2akle8@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/5VXc0V0qkl",
  },
  {
    id: 151,
    name: "Bonita Long Dress Dres Wanita Import",
    price: 159800,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134201-23030-4tp5267cw5nv78@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/40ioDjJPIh",
  },
  {
    id: 152,
    name: "Mie Porang Shirataki DIETMEAL rasa Buldak",
    price: 9950,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134275-8259z-mv2oskkv20w3dc@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/2gDQdGlZbD",
  },
  {
    id: 153,
    name: "Teh Celup Herbal Praktis JSR Liver Detox Hati Daun Sukun Seledri Jahe Terlaris",
    price: 66000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134201-81ztk-mufedupmb9qb71.webp",
    shopeeUrl: "https://s.shopee.co.id/907UAtjrhC",
  },
  {
    id: 154,
    name: "Baju Stelan Setelan Pakaian Atasan Gamis Gmis Dress",
    price: 122300,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/5eac69495b110310caafc678dc09045e@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/30qH1rG7HX",
  },
  {
    id: 155,
    name: "PROMO PAKET 4 SAMBAL HEMAT NIKMAT LENGKAP - SAMBEL MAKBE",
    price: 118564,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zto-mudo5eng1k3p3d@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7pvWmjAyY3",
  },
  {
    id: 156,
    name: "Wallpaper Dinding Motif Kayu Elegant Sale 8M",
    price: 37960,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224v-mgm0m1whk0eg4e@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/70MPnBMWgz",
  },
  {
    id: 157,
    name: "STALKER - Jacket Tracktop Suit Tracksuit Garage Division Black",
    price: 165000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-7qvfy-liqzkbpy1asqf5@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/AAJRYzU7kc",
  },
  {
    id: 158,
    name: "KERIPIK USUS AYAM GORENG 125gr / 250gr / 500gr / 1 Kg",
    price: 19500,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasc-m5e60xyfc9ns5d@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/6q2zaqq16g",
  },
  {
    id: 159,
    name: "paket hemat pempek kulit isi 40pcx/cuka 1 botol ikan khas palembang",
    price: 79800,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wt-mp3w1ytr03d72b@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/5VXc0O2vBE",
  },
  {
    id: 160,
    name: "Teh Celup Seduhan Alami JSR Asam Urat Nyeri Sendi Jahe Seledri",
    price: 66000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zte-mtxap4ohu3uo1a@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/8po3yV3poD",
  },
  {
    id: 161,
    name: "ALUNA MAXI Dress Muslim Muslimah Baju Bju Lebaran",
    price: 150000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134201-23030-wuytcx3fv5nv63.webp",
    shopeeUrl: "https://s.shopee.co.id/1gKtRJsPiN",
  },
  {
    id: 162,
    name: "Stalker - Tracksuit jacket pria tracktop casual parasut waterprof original keren stalker",
    price: 370000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7qul3-liv50uirgbpzc9.webp",
    shopeeUrl: "https://s.shopee.co.id/4fyV0oqg4Y",
  },
  {
    id: 163,
    name: "Nura Dress Baju Bju Gamis Terbaru",
    price: 167500,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7r98t-lss773jf69jt4a@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9fNAxzlFLc",
  },
  {
    id: 164,
    name: "SQUISHY BUN DUMPLING IMUT RANDOM",
    price: 35000,
    category: "Anak & Hobi",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zte-mra7dzh47abpf3@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/70MPn5H2qA",
  },
  {
    id: 165,
    name: "Stalker Jacket Coach - Keep Riding",
    price: 146000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7r98r-ln2fqei3bjm4f4@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/2Vu0Qnksvq",
  },
  {
    id: 166,
    name: "Gaun Panjang Coklat Wanita Gamis Terbaru Kekinian",
    price: 95300,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-824ib-mpingeq3j4ek3f@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/3g5xovqXZO",
  },
  {
    id: 167,
    name: "KERUPUK KULIT SAPI SPESIAL",
    price: 28500,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasg-m5pgt3d3ejvaaf@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/1gKtRFGMad",
  },
  {
    id: 168,
    name: "Gamis Abaya Turkey",
    price: 250000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7qul0-lf4ig9c8m3b185@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9pgbAELpSv",
  },
  {
    id: 169,
    name: "paket hemat pempek ikan campur isi 100pcx/cuka kental 1 botol kota palembang",
    price: 139000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822ws-mp3v0ait0um9a8@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/40ioDUXzUM",
  },
  {
    id: 170,
    name: "Stalker Jacket Coach - Make Money Hitam",
    price: 150000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/f88ec286820bac4151f17d2d9a7d2fff@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9KkKZHO3lN",
  },
  {
    id: 171,
    name: "Seduhan Kering Asli JSR Ginjal Batu Ginjal Jahe Daun Sukun Seledri Herbal Asli",
    price: 99000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztc-mrwiygeqy0at84@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/2LaaEOxdUw",
  },
  {
    id: 172,
    name: "Sambal Cumi Cabe Ijo 120g Makbe - Sambal Cumi Asin Pedas Homemade Siap Makan - Cumi Cabai Hijau Gurih",
    price: 27948,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wl-mnrcv2b428li9c@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/4fyV0ftYal",
  },
  {
    id: 173,
    name: "Mie Porang Dietmeal rasa Goreng",
    price: 8950,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zth-mv2kyalp9erpab@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7KzGBZ1L5v",
  },
  {
    id: 174,
    name: "GAMIS KONDANGAN I ABAYA I VIRAL MAHREEN ABAYA TURKEY VIRAL TERBARU 2025 BAHAN CERUTY BABYDOLL",
    price: 80000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-825bc-mrbwmgbc8c936b@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/1Li32Vgvoa",
  },
  {
    id: 175,
    name: "Laura Maxi Dress",
    price: 120000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/f4b99b564eb804188f2707a579124722@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/5LEBnqjZKn",
  },
  {
    id: 176,
    name: "Tas totebag wanita tas bahu wanita tas kuliah",
    price: 104990,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/eacdc8d7bce3853900c04c13dff94c3c@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9KkKZBlNjg",
  },
  {
    id: 177,
    name: "jaket pria mantel tebal long coat terbaru",
    price: 155000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-823r6-mp6hx1uo1xj56b@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/3qPO143uAq",
  },
  {
    id: 178,
    name: "TAS BAHU WANITA CHARSEN N KEIT SIMPLE MOTIF POLOS TAS WANITA IMPORT#142",
    price: 76000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/0eb606be23f204bd039bf9eb5078273f@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/gSMFDWeGW",
  },
  {
    id: 179,
    name: "Gamis Kondangan l Celline Volume 2 l Seragaman",
    price: 145000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-8227p-mhgbmhz35sso91@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9AQuIR52iA",
  },
  {
    id: 180,
    name: "Tas bahu wanita zar4 shoulder bag wanita style simple",
    price: 85000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rbk8-mab28llp4y2o7b.webp",
    shopeeUrl: "https://s.shopee.co.id/8fUdhVPDx2",
  },
  {
    id: 181,
    name: "Cuanki CUAN-Q Ramen Bundling 5 biji BPOM",
    price: 55000,
    category: "Kuliner",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wt-mlexghoedpfo3f@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/4B2ELDtXu5",
  },
  {
    id: 182,
    name: "GAMIS KONDANGAN I GAMIS VIRAL Gamis Terbaru Elegan Mewah Nadhira Dress Bahan Ceruty",
    price: 80000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztl-mecpnfrma4n4c9@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/6AnIitDyIp",
  },
  {
    id: 183,
    name: "Teko Listrik Kettle Elektrik Pemanas Air Termos Air Panas BMW 2Liter 400W Stainles SUS 304 FoodGrade",
    price: 77616,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-7req0-mdvab24x9kgt5d@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/3qPNwanemT",
  },
  {
    id: 184,
    name: "iPhone 12 PROMAX 128GB/256GB GOOD CONDITION LIKE NEW BERGARANSI",
    price: 5400000,
    category: "Gadget",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7ra0t-mcn9hdfr1y54f6@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/3g5xkHJHrp",
  },
  {
    id: 185,
    name: "NEWBIE Jacket Hoodie Pria Aestetic Sweater Oversize COD Switer Cowo/Cewe Terlaris Dan Terbaru Gambar Wanpis Hodie Original",
    price: 69290,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/001c8220c367f09d3c71d94715893ec5@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7VIgJJMd06",
  },
  {
    id: 186,
    name: "Sepatu Snekaers Import Pria Wanita 38-44 Sepatu Running Pria Wanita 38-44 Sepatu Formal Pria Wanita 38-44",
    price: 84500,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasl-m36b1ae93k6mda@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9pgb5adea6",
  },
  {
    id: 187,
    name: "Limited - Tas Selempang Wanita 8283 Sling Bag Parasut",
    price: 120000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztp-meb8g7ecpcljd3@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/6L6iv9A9KY",
  },
  {
    id: 188,
    name: "Kaos T Pita Renda Mewah 100% Katun Hitam, Oversize Gaya Fashion Wanita",
    price: 50000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-82252-mi2sa70esge828.webp",
    shopeeUrl: "https://s.shopee.co.id/8VBDV6WL20",
  },
  {
    id: 189,
    name: "Safety Boots Original Leather Odon Cibaduyut Premium Sepatu Pria Casual Hitam Coklat Fashion Premium",
    price: 495000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-822wr-mpepxwwyrwn5c5@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/7VIgJCBQo2",
  },
  {
    id: 190,
    name: "IwIeIaIrI Tas Selempang Wanita Tas Anyaman Bahu Shoulder Women Bag Retro Eropa Minimalis Kepribadian",
    price: 68900,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7ras9-m3yjj2fqlb7gb7@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9V3kGSjOkh",
  },
  {
    id: 191,
    name: "JAKET GUNUNG TEBAL LEMBUT/JAKET ANTI AIR PRIA WANITA",
    price: 145999,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7r98r-ln6x0az4u4qefe@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/50bKuB9Who",
  },
  {
    id: 192,
    name: "Oldiac Uniqeve - Sepatu Lari Pria Dewasa Running Sport Olahraga",
    price: 170397,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zte-mt9dddgjjcax74@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/4Vf4JEuzXS",
  },
  {
    id: 193,
    name: "VENVE - AstroGlitch Putih Ice Blue Sepatu Running & Jogging Pria Wanita | Ringan dan Nyaman",
    price: 184320,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224x-mkchbhrz89aab2@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/BW59G3uwH",
  },
  {
    id: 194,
    name: "Kaos Pria Wanita Converse All Star Logo - Kaos Oblong Polos Premium Cotton - T-shirt Casual Trendy",
    price: 48000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-825zx-mlg4u8erpcsj63@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/1W1Sjh7Z0r",
  },
  {
    id: 195,
    name: "Sepatu pria 100% kulit sapi, serbaguna, bergaya tren, sepatu bisnis, sepatu untuk bapak, sepatu santai",
    price: 400000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rasf-m650cid7a3cy47.webp",
    shopeeUrl: "https://s.shopee.co.id/3LT6v2Vz58",
  },
  {
    id: 196,
    name: "DIFEN Tas Bahu Wanita tas wanita import wanita Tas Underarm Bag shoulder bag womenbag tas tali tas wanita kasual rapi tas wanita",
    price: 115793,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81zto-mqx3ht98l9mp88.webp",
    shopeeUrl: "https://s.shopee.co.id/5AukF8TQco",
  },
  {
    id: 197,
    name: "Kaos Pria Detective Conan-KATUN 100% PREMIUM! FREE ONGKIR Model JAPAN STYLE Kirim LANGSUNG",
    price: 50000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-8259n-mgdaeg0fv1fs94.webp",
    shopeeUrl: "https://s.shopee.co.id/6L6hWoKC2b",
  },
  {
    id: 198,
    name: "POLO FELIX - Tas Ransel Sekolah Wanita Tas Sekolah Pria Tas Laptop Kantor Tas Kerja",
    price: 198900,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-82251-mh76pfy4ke17db@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/LpUNlePih",
  },
  {
    id: 199,
    name: "Kaos One Piece Luffy Pria - Katun Premium Oversize Nyaman GRATIS ONGKIR Stok Siap Kirim",
    price: 50000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-821fo-mgrpvjs22mfc79@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/gSKmLyAEP",
  },
  {
    id: 200,
    name: "Kaos Polo Shirt Pria, CR0 Hitam Lengan Pendek Q.Bee",
    price: 116000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7ra0i-mdqa371krjh488@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/70MODLMIVw",
  },
  {
    id: 201,
    name: "Botol Tumbler dengan Pemanas Air Electric Portable Panas Cepat 450 ml Portabel",
    price: 275000,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztl-me6sio1vur5tca@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/BW3ujNgMt",
  },
  {
    id: 202,
    name: "Kaos Katun Lengan Pendek Distro Amerika Terbaru 2026 | Sama Model Mall | Atasan Street Style Serbaguna Pria Wanita",
    price: 45000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-8224s-mjz0ugi59mo7f5@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/2LaYUh2mBv",
  },
  {
    id: 203,
    name: "Kaos Oversize Pria | Atasan Santai Pria Lengan Pendek | Kaos Pria Kekinian Desain Asli 100% Original",
    price: 45000,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-81ztn-mf2bgz17nll971@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/8AYLROOCpS",
  },
  {
    id: 204,
    name: "Javish tumbler double wall 40oz premium stainless steel / botol minum portable teh kopi fitness vacuum insulation thermos",
    price: 156250,
    category: "Rumah Tangga",
    image:
      "https://down-id.img.susercontent.com/file/id-11134207-7rbke-m7ga4vlk1ii4ca@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/9AQsdCRKD3",
  },
  {
    id: 205,
    name: "Eau De Parfume - KOKE \"BLACK COFFEE\"",
    price: 100000,
    category: "Kecantikan",
    image:
      "https://down-id.img.susercontent.com/file/id-11134201-7r98p-lqn5mzi59c0u1e@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/1CcwXMiiB",
  },
  {
    id: 206,
    name: "kemeja Koko kemko embos original terbaru baju muslim pria terbaru",
    price: 74800,
    category: "Fashion",
    image:
      "https://down-id.img.susercontent.com/file/sg-11134201-8258p-mtjlu0mo38xt7c@resize_w450_nl.webp",
    shopeeUrl: "https://s.shopee.co.id/3LT4ueIxWR",
  },
];