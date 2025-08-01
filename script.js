const ALCOHOL_DATA = (() => {
  // Four generic images to use in round-robin
  const genericImages = [
    '/assets/cheers-beach.jpg',
    '/assets/glass-sunset1.jpg',
    '/assets/glass-sunset2.jpg',
    '/assets/beer-sunset.jpg'
  ];
  // Brand image patterns (leave these untouched)
  const brandPatterns = [
    '/assets/budweiser-water.jpg',
    '/assets/tuborg-beach.jpg',
    '/assets/kingfisher-beach.jpg',
    '/assets/bira91-blonde.jpg',
    '/assets/carlsberg-beach.jpg',
    '/assets/corona-beach.jpg',
    '/assets/heineken-beach.jpg'
  ];
  // Original data
  const raw = [
    {"name": "Foster's Strong Premium Beer (Bottle)", "link": "https://example.com/liquor-price/fosters-strong-premium-beer-bottle-p430.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset2.jpg"},
    {"name": "Simba Wit Beer (Bottle)", "link": "https://example.com/liquor-price/simba-wit-beer-bottle-p467.html", "price": "₹ 70.00", "volume": "330 ml", "image": "/assets/cheers-beach.jpg"},
    {"name": "Ultra max (Can)", "link": "https://example.com/liquor-price/ultra-max-can-p485.html", "price": "₹ 120.00", "volume": "500 ml", "image": "/assets/glass-sunset1.jpg"},
    {"name": "Royal Challenge Premium Lager Beer (Bottle)", "link": "https://example.com/liquor-price/royal-challenge-premium-lager-beer-india-p464.html", "price": "₹ 50.00", "volume": "330 ml", "image": "/assets/beer-sunset.jpg"},
    {"name": "Hoegaarden Beer (Bottle)", "link": "https://example.com/liquor-price/hoegaarden-beer-bottle-p509.html", "price": "₹ 280.00", "volume": "330 ml", "image": "/assets/glass-sunset2.jpg"},
  {"name": "Kingfisher Strong Premium Beer (Bottle)", "link": "https://example.com/liquor-price/kingfisher-strong-premium-beer-bottle-p446.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "KnockOut Refreshing Strong Beer (Bottle)", "link": "https://example.com/liquor-price/knockout-refreshing-strong-beer-bottle-p453.html", "price": "₹ 170.00", "volume": "1000 ml", "image": "/assets/cheers-beach.jpg"},
  {"name": "Leffe Beer (Bottle)", "link": "https://example.com/liquor-price/leffe-beer-history-brewing-process-flavour-profile-p513.html", "price": "₹ 280.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Tuborg STRONG PREMIUM Beer (Bottle)", "link": "https://example.com/liquor-price/tuborg-strong-premium-beer-bottle-p476.html", "price": "₹ 110.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset2.jpg"},
  {"name": "Eight Finger Eddie Pineapple Sasson (Bottle)", "link": "https://example.com/liquor-price/eight-finger-eddie-pineapple-sasson-bottle-p425.html", "price": "₹ 100.00", "volume": "330 ml", "image": "/assets/beer-sunset.jpg"},
  {"name": "Ultra max (Bottle)", "link": "https://example.com/liquor-price/ultra-max-bottle-p483.html", "price": "₹ 150.00", "volume": "650 ml\n\n330 ml", "image": "/assets/cheers-beach.jpg"},
  {"name": "Kingfisher BLUE Premium Beer (Can)", "link": "https://example.com/liquor-price/kingfisher-blue-premium-beer-can-p440.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "St. Bernardus Tripel (Bottle)", "link": "https://example.com/liquor-price/st-bernardus-tripel-bottle-p518.html", "price": "₹ 160.00", "volume": "330 ml", "image": "/assets/cheers-beach.jpg"},
  {"name": "Stella Artois Premium Lager Beer (Bottle)", "link": "https://example.com/liquor-price/stella-artois-premium-lager-beer-bottle-p521.html", "price": "₹ 180.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Peroni Nastro Azzurro Birra Superiore (Bottle)", "link": "https://example.com/liquor-price/peroni-nastro-azzurro-birra-superiore-bottle-p516.html", "price": "₹ 130.00", "volume": "330 ml", "image": "/assets/glass-sunset2.jpg"},
  {"name": "UB Export Strong Premium Beer (Bottle)", "link": "https://example.com/liquor-price/ub-export-strong-premium-beer-bottle-p481.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/beer-sunset.jpg"},
  {"name": "Kingfisher Premium Lager Beer (Can)", "link": "https://example.com/liquor-price/kingfisher-premium-lager-beer-india-culture-ingredients-p444.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "BIRA 91 WHITE (Bottle)", "link": "https://example.com/liquor-price/bira-91-white-bottle-p411.html", "price": "₹ 60.00", "volume": "330 ml", "image": "/assets/bira91-blonde.jpg"},
  {"name": "Guinness Draught Beer 440ml (Bottle)", "link": "https://example.com/liquor-price/guinness-draught-beer-440ml-bottle-p504.html", "price": "₹ 375.00", "volume": "440 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Kingfisher Draught Beer (Can)", "link": "https://example.com/liquor-price/kingfisher-draught-beer-can-p442.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "Carlsberg All Malt Premium Beer (Can)", "link": "https://example.com/liquor-price/carlsberg-all-malt-premium-beer-can-p420.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/carlsberg-beach.jpg"},
  {"name": "Schnieder Weisse beer (Bottle)", "link": "https://example.com/liquor-price/schnieder-weisse-beer-bottle-p517.html", "price": "₹ 200.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Bira 91 Blonde (Bottle)", "link": "https://example.com/liquor-price/bira-91-blonde-bottle-p407.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/bira91-blonde.jpg"},
  {"name": "Kingfisher Ultra Lager Beer (Can)", "link": "https://example.com/liquor-price/kingfisher-ultra-lager-beer-can-p452.html", "price": "₹ 120.00", "volume": "500 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "The Original Haywards 5000 Super Strong Beer (Can)", "link": "https://example.com/liquor-price/the-original-haywards-5000-super-strong-beer-can-p470.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Simba Lager Beer (Bottle)", "link": "https://example.com/liquor-price/simba-lager-beer-india-history-ingredients-flavour-p465.html", "price": "₹ 60.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Miller High Life (Bottle)", "link": "https://example.com/liquor-price/miller-high-life-bottle-p461.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "The Original Haywards 5000 Super Strong Beer (Bottle)", "link": "https://example.com/liquor-price/the-original-haywards-5000-super-strong-beer-bottle-p468.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Knockout Refreshing Strong Beer (Can)", "link": "https://example.com/liquor-price/knockout-refreshing-strong-beer-can-p456.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Fosters Lager Beer (Can)", "link": "https://example.com/liquor-price/fosters-lager-beer-can-p428.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Witlinger Wheat Ale (Bottle)", "link": "https://example.com/liquor-price/witlinger-wheat-ale-uk-india-craft-beer-p489.html", "price": "₹ 80.00", "volume": "330 ml", "image": "/assets/glass-sunset2.jpg"},
  {"name": "Heineken Beer (Bottle)", "link": "https://example.com/liquor-price/heineken-beer-history-ingredients-flavour-profile-p505.html", "price": "₹ 70.00", "volume": "330 ml", "image": "/assets/heineken-beach.jpg"},
  {"name": "UB Export Lager Beer (Bottle)", "link": "https://example.com/liquor-price/ub-export-lager-beer-bottle-p479.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Murphy's Irish Stout (Can)", "link": "https://example.com/liquor-price/murphys-irish-stout-can-p514.html", "price": "₹ 500.00", "volume": "500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Hopper Witbier Beer (Bottle)", "link": "https://example.com/liquor-price/hopper-witbier-beer-bottle-p435.html", "price": "₹ 120.00", "volume": "330 ml", "image": "/assets/beer-sunset.jpg"},
  {"name": "Budweiser Premium King of Beers (Can)", "link": "https://example.com/liquor-price/budweiser-premium-king-of-beers-can-p416.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/budweiser-water.jpg"},
  {"name": "Edelweiss Beer (Bottle)", "link": "https://example.com/liquor-price/edelweiss-beer-bottle-p500.html", "price": "₹ 180.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Kingfisher BLUE Premium Beer (Bottle)", "link": "https://example.com/liquor-price/kingfisher-blue-premium-beer-bottle-p438.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "Eight Finger Eddie Beer (Bottle)", "link": "https://example.com/liquor-price/eight-finger-eddie-beer-bottle-p424.html", "price": "₹ 110.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Tuborg Green Beer (Can)", "link": "https://example.com/liquor-price/tuborg-green-beer-can-p475.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/tuborg-beach.jpg"},
  {"name": "Christoffel Bier (Bottle)", "link": "https://example.com/liquor-price/christoffel-bier-bottle-p495.html", "price": "₹ 275.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Beck’s Ice Beer (Can)", "link": "https://example.com/liquor-price/becks-ice-beer-refreshing-german-brew-p493.html", "price": "₹ 60.00", "volume": "500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Goa Kings Pilsner Beer (Bottle)", "link": "https://example.com/liquor-price/goa-kings-pilsner-beer-bottle-p433.html", "price": "₹ 59.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Indus Pride Citrusy Cardamom Premium Lager Beer (Bottle)", "link": "https://example.com/liquor-price/indus-pride-citrusy-cardamom-premium-lager-beer-p436.html", "price": "₹ 65.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Peroni Nastro Azzurro Beer (Bottle)", "link": "https://example.com/liquor-price/peroni-nastro-azzurro-beer-bottle-p515.html", "price": "₹ 185.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Budweiser Magnum Strong Beers (Can)", "link": "https://example.com/liquor-price/budweiser-magnum-strong-beers-can-p413.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/budweiser-water.jpg"},
  {"name": "Kingfisher Ultra Lager Beer (Bottle)", "link": "https://example.com/liquor-price/kingfisher-ultra-lager-beer-bottle-p450.html", "price": "₹ 150.00", "volume": "650 ml\n\n330 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "Kapittel Watou Pater (Bottle)", "link": "https://example.com/liquor-price/kapittel-watou-pater-belgian-abbey-beer-history-flavour-p511.html", "price": "₹ 1153.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "1906 Reserva Beer (Bottle)", "link": "https://example.com/liquor-price/1906-reserva-beer-bottle-p490.html", "price": "₹ 250.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Corona sunsets beer (Bottle)", "link": "https://example.com/liquor-price/corona-sunsets-beer-bottle-p499.html", "price": "₹ 280.00", "volume": "473 ml", "image": "/assets/corona-beach.jpg"},
  {"name": "Witlinger Premium Lager (Bottle)", "link": "https://example.com/liquor-price/witlinger-premium-lager-bottle-p488.html", "price": "₹ 80.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "KingFisher Premium Lager Beer (Bottle)", "link": "https://example.com/liquor-price/kingfisher-premium-lager-beer-bottle-p443.html", "price": "₹ 60.00", "volume": "330 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "Corona Light (Bottle)", "link": "https://example.com/liquor-price/corona-light-bottle-p498.html", "price": "₹ 140.00", "volume": "355 ml", "image": "/assets/corona-beach.jpg"},
  {"name": "BIRA 91 STRONG (Bottle)", "link": "https://example.com/liquor-price/bira-91-strong-bottle-p410.html", "price": "₹ 160.00", "volume": "650 ml\n\n330 ml", "image": "/assets/bira91-blonde.jpg"},
  {"name": "Carlsberg Elephant Strong Super Premium Beer (Can)", "link": "https://example.com/liquor-price/carlsberg-elephant-strong-super-premium-beer-can-p423.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/carlsberg-beach.jpg"},
  {"name": "Kingfisher Strong Premium Beer (Can)", "link": "https://example.com/liquor-price/kingfisher-strong-premium-beer-india-p448.html", "price": "₹ 100.00", "volume": "500 ml\n\n500 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "Budweiser Premium King of Beers (Bottle)", "link": "https://example.com/liquor-price/budweiser-premium-king-of-beers-bottle-p415.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/budweiser-water.jpg"},
  {"name": "Simba Stout Beer (Bottle)", "link": "https://example.com/liquor-price/simba-stout-beer-india-flavour-profile-ingredients-p466.html", "price": "₹ 90.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Foster's Strong Premium Beer (Can)", "link": "https://example.com/liquor-price/fosters-strong-premium-beer-can-p432.html", "price": "₹ 110.00", "volume": "500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Tuborg Strong Premium Beer (Can)", "link": "https://example.com/liquor-price/tuborg-strong-premium-beer-can-p478.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/tuborg-beach.jpg"},
  {"name": "Carlsberg Elephant Strong Super Premium Beer (Bottle)", "link": "https://example.com/liquor-price/carlsberg-elephant-strong-super-premium-beer-p422.html", "price": "₹ 120.00", "volume": "650 ml", "image": "/assets/carlsberg-beach.jpg"},
  {"name": "Beck’s Ice Beer (Bottle)", "link": "https://example.com/liquor-price/becks-ice-beer-bottle-p492.html", "price": "₹ 45.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "White Owl Spark Beer (Bottle)", "link": "https://example.com/liquor-price/white-owl-spark-beer-bottle-p487.html", "price": "₹ 70.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Miller ace strong (Can)", "link": "https://example.com/liquor-price/miller-ace-strong-can-p460.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Fosters Lager Beer (Bottle)", "link": "https://example.com/liquor-price/fosters-lager-beer-bottle-p426.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Knockout Refreshing Strong Beer (Bottle)", "link": "https://example.com/liquor-price/knockout-refreshing-strong-beer-bottle-p453.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Budejovicky Budvar Czech Beer (Bottle)", "link": "https://example.com/liquor-price/budejovicky-budvar-czech-beer-bottle-p494.html", "price": "₹ 150.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Miller High Life tin (Can)", "link": "https://example.com/liquor-price/miller-high-life-tin-can-p463.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Miller ace strong (Bottle)", "link": "https://example.com/liquor-price/miller-ace-strong-bottle-p458.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Heineken tin Beer (Can)", "link": "https://example.com/liquor-price/heineken-tin-beer-can-p508.html", "price": "₹ 100.00", "volume": "500 ml", "image": "/assets/heineken-beach.jpg"},
  {"name": "Fuller's London Pride Beer (Bottle)", "link": "https://example.com/liquor-price/fullers-london-pride-beer-bottle-p502.html", "price": "₹ 170.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Geist Dark Hand-Crafted Natural Beer (Bottle)", "link": "https://example.com/liquor-price/geist-dark-hand-crafted-natural-beer-bottle-p503.html", "price": "₹ 180.00", "volume": "355 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "St. Feuillien - Tripel (Bottle)", "link": "https://example.com/liquor-price/st-feuillien-tripel-belgian-beer-history-flavour-p519.html", "price": "₹ 120.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Hopper Blonde Beer (Bottle)", "link": "https://example.com/liquor-price/hopper-blonde-beer-bottle-p434.html", "price": "₹ 120.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Arbor Smooth Criminal (Can)", "link": "https://example.com/liquor-price/arbor-smooth-criminal-can-p405.html", "price": "₹ 120.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Stout Super Bock Sabor (Bottle)", "link": "https://example.com/liquor-price/stout-super-bock-sabor-portugal-rich-flavour-p522.html", "price": "₹ 125.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Corona Extra Beer (Bottle)", "link": "https://example.com/liquor-price/corona-extra-beer-bottle-p497.html", "price": "₹ 140.00", "volume": "355 ml", "image": "/assets/corona-beach.jpg"},
  {"name": "White Owl Diablo Beer (Bottle)", "link": "https://example.com/liquor-price/white-owl-diablo-beer-bottle-p486.html", "price": "₹ 90.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Hoegaarden Wit Blanche 330ml (Bottle)", "link": "https://example.com/liquor-price/hoegaarden-wit-blanche-330ml-bottle-p510.html", "price": "₹ 150.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Estrella Galicia Beer (Bottle)", "link": "https://example.com/liquor-price/estrella-galicia-beer-bottle-p501.html", "price": "₹ 225.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Kronenbourg 1664 Blanc Beer (Bottle)", "link": "https://example.com/liquor-price/kronenbourg-1664-blanc-beer-bottle-p512.html", "price": "₹ 160.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Arbor Goa Bliss (Bottle)", "link": "https://example.com/liquor-price/arbor-goa-bliss-bottle-p403.html", "price": "₹ 95.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Heineken Lager Beer (Bottle)", "link": "https://example.com/liquor-price/heineken-lager-beer-bottle-p506.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/heineken-beach.jpg"},
  {"name": "Corona Beer (Bottle)", "link": "https://example.com/liquor-price/corona-beer-bottle-p496.html", "price": "₹ 125.00", "volume": "330 ml", "image": "/assets/corona-beach.jpg"},
  {"name": "Asahi Japan No.1 Beer (Bottle)", "link": "https://example.com/liquor-price/asahi-japan-no1-beer-bottle-p491.html", "price": "₹ 160.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Tuborg Booster Strong Premium Beer (Bottle)", "link": "https://example.com/liquor-price/tuborg-booster-strong-premium-beer-bottle-p472.html", "price": "₹ 120.00", "volume": "650 ml", "image": "/assets/tuborg-beach.jpg"},
  {"name": "Carlsberg All Malt Premium Beer (Bottle)", "link": "https://example.com/liquor-price/carlsberg-all-malt-premium-beer-bottle-p419.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/carlsberg-beach.jpg"},
  {"name": "Kingfisher Premium Lager Beer (Bottle)", "link": "https://example.com/liquor-price/kingfisher-premium-lager-beer-bottle-p443.html", "price": "₹ 120.00", "volume": "650 ml", "image": "/assets/kingfisher-beach.jpg"},
  {"name": "St.Bernardus ABT-12 (Bottle)", "link": "https://example.com/liquor-price/stbernardus-abt-12-bottle-p520.html", "price": "₹ 120.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Tsingtao Biere Beer (Bottle)", "link": "https://example.com/liquor-price/tsingtao-biere-beer-bottle-p523.html", "price": "₹ 145.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Arbor Easy Rider (Can)", "link": "https://example.com/liquor-price/arbor-easy-rider-can-p404.html", "price": "₹ 95.00", "volume": "330 ml", "image": "/assets/glass-sunset1.jpg"},
  {"name": "Budweiser Magnum Strong Beers (Bottle)", "link": "https://example.com/liquor-price/budweiser-magnum-strong-beers-bottle-p412.html", "price": "₹ 120.00", "volume": "650 ml\n\n330 ml", "image": "/assets/budweiser-water.jpg"},
  {"name": "BIRA 91 IPA (Bottle)", "link": "https://example.com/liquor-price/bira-91-ipa-bottle-p408.html", "price": "₹ 80.00", "volume": "330 ml", "image": "/assets/bira91-blonde.jpg"},
  {"name": "Tuborg Green Beer (Bottle)", "link": "https://example.com/liquor-price/tuborg-green-beer-bottle-p473.html", "price": "₹ 110.00", "volume": "650 ml\n\n330 ml", "image": "/assets/tuborg-beach.jpg"}
  ];
  // Assign generic images in round-robin, preserving branded images
  let genericIdx = 0;
  return raw.map(item => {
    // If image is a brand-specific image, leave as is
    if (brandPatterns.some(pattern => item.image && item.image.includes(pattern))) {
      return item;
    }
    // Otherwise assign next generic image
    const newItem = { ...item };
    newItem.image = genericImages[genericIdx % genericImages.length];
    genericIdx++;
    return newItem;
  });
})();


// Axzora Main JS
// Handles: Alcohol modal, navigation, API fetches, skeleton loaders, fade-in

document.addEventListener('DOMContentLoaded', function () {
  // Modal logic for Alcohol
  const alcoholLinks = document.querySelectorAll('.alcohol-link');
  const modal = document.getElementById('modal');
  const modalYes = document.getElementById('modal-yes');
  const modalNo = document.getElementById('modal-no');

  // Always show modal on click
  alcoholLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      modal.classList.add('active');
      modal.focus();
    });
  });

  // Modal buttons
  if (modalYes && modalNo) {
    modalYes.onclick = function () {
      modal.classList.remove('active');
      if (window.location.pathname.endsWith('alcohol.html')) return;
      window.location.href = 'alcohol.html';
    };
    modalNo.onclick = function () {
      modal.classList.remove('active');
    };
  }

  // Close modal on ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') modal.classList.remove('active');
  });

  // Fade-in effect for main content
  const main = document.querySelector('main');
  if (main) {
    main.style.opacity = 0;
    setTimeout(() => {
      main.style.transition = 'opacity 0.7s cubic-bezier(.4,0,.2,1)';
      main.style.opacity = 1;
    }, 60);
  }

  // Page-specific JS
  if (window.pageType === 'jobs') loadJobs();
  if (window.pageType === 'events') {
    loadEvents();
    startConfetti();
  }
  if (window.pageType === 'hotels') loadHotels();
  if (window.pageType === 'alcohol') loadAlcohol();
  if (window.pageType === 'parties') {
    loadParties();
    startDiscoLights();
  }

// --- Disco Lights Animation for Parties Page ---
function startDiscoLights() {
  const canvas = document.getElementById('disco-canvas');
  if (!canvas) return;
  // Guarantee transparency
  canvas.style.background = 'transparent';
  const ctx = canvas.getContext('2d', { alpha: true });
  let W = window.innerWidth;
  let H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;

  const discoColors = [
    '#ff0080', '#7928ca', '#00ffd0', '#ffe600', '#00c3ff', '#ff4f00', '#3fff00', '#ff00ea', '#00ffb4', '#ffea00'
  ];
  const spots = [];
  const spotCount = 14;
  for (let i = 0; i < spotCount; i++) {
    // Each light gets its own orbit center and radius
    const orbitRadiusX = W * (0.2 + 0.3 * Math.random()); // 20%-50% of width
    const orbitRadiusY = H * (0.2 + 0.3 * Math.random()); // 20%-50% of height
    const orbitCenterX = W * (0.15 + 0.7 * Math.random()); // 15%-85% of width
    const orbitCenterY = H * (0.15 + 0.7 * Math.random()); // 15%-85% of height
    spots.push({
      orbitRadiusX,
      orbitRadiusY,
      orbitCenterX,
      orbitCenterY,
      r: 120 + Math.random() * 80,
      color: discoColors[i % discoColors.length],
      angle: Math.random() * Math.PI * 2,
      speed: 0.005 + Math.random() * 0.007,
      phase: Math.random() * Math.PI * 2
    });
  }
  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
  }
  window.addEventListener('resize', resizeCanvas);

  function animateDisco() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < spots.length; i++) {
      let s = spots[i];
      // Move in a large ellipse orbit across the page
      s.angle += s.speed;
      s.x = s.orbitCenterX + Math.cos(s.angle + s.phase) * s.orbitRadiusX;
      s.y = s.orbitCenterY + Math.sin(s.angle + s.phase) * s.orbitRadiusY;
      // Draw radial gradient
      let grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
      grad.addColorStop(0, s.color + 'cc');
      grad.addColorStop(0.5, s.color + '33');
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.7;
      ctx.fill();
      ctx.globalAlpha = 1.0;
    }
    requestAnimationFrame(animateDisco);
  }
  animateDisco();
}


// --- Confetti Animation for Events Page ---
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth;
  let H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;

  const confettiColors = ['#f44336','#e91e63','#9c27b0','#3f51b5','#2196f3','#4caf50','#ffeb3b','#ff9800','#ff5722','#00bcd4','#8bc34a'];
  const confettiPapers = [];
  const paperCount = Math.floor(W / 20) + 30;

  function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function ConfettiPaper() {
    this.x = Math.random() * W;
    this.y = Math.random() * -H;
    this.r = randomInt(6, 14);
    this.color = confettiColors[randomInt(0, confettiColors.length-1)];
    this.tilt = randomInt(-10, 10);
    this.tiltAngle = 0;
    this.tiltAngleIncremental = (Math.random() * 0.07) + 0.03;
    this.speed = randomInt(2, 4) + Math.random();
    this.opacity = Math.random() * 0.4 + 0.6;
  }

  ConfettiPaper.prototype.draw = function(ctx) {
    ctx.beginPath();
    ctx.lineWidth = this.r;
    ctx.strokeStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.moveTo(this.x + this.tilt + this.r/3, this.y);
    ctx.lineTo(this.x + this.tilt, this.y + this.r*2);
    ctx.stroke();
    ctx.globalAlpha = 1.0;
  };

  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
  }
  window.addEventListener('resize', resizeCanvas);

  for (let i = 0; i < paperCount; i++) {
    confettiPapers.push(new ConfettiPaper());
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < confettiPapers.length; i++) {
      let p = confettiPapers[i];
      p.y += p.speed;
      p.x += Math.sin(p.tiltAngle) * 2;
      p.tiltAngle += p.tiltAngleIncremental;
      if (p.y > H + 20) {
        // respawn at top
        p.x = Math.random() * W;
        p.y = -10;
        p.tilt = randomInt(-10, 10);
        p.tiltAngle = 0;
        p.speed = randomInt(2, 4) + Math.random();
        p.color = confettiColors[randomInt(0, confettiColors.length-1)];
        p.opacity = Math.random() * 0.4 + 0.6;
      }
      p.draw(ctx);
    }
    requestAnimationFrame(animateConfetti);
  }
  animateConfetti();
}

});

// --- Parties Page ---
function loadParties() {
  const partiesList = document.getElementById('parties-list');
  partiesList.innerHTML = skeletonEventCards(4);
  // 6 custom party images for round-robin assignment
  const partyImages = [
    'assets/party1.jpg',
    'assets/party2.jpg',
    'assets/party3.jpg',
    'assets/party4.jpg',
    'assets/party5.jpg',
    'assets/party6.jpg'
  ];
  fetch('https://nbgbgip8s1.execute-api.ap-south-1.amazonaws.com/goa')
    .then(r => r.json())
    .then(data => {
      partiesList.classList.remove('skeleton-loader');
      partiesList.innerHTML = data.map((ev, idx) => {
        // Use event image if present, otherwise use round-robin party image
        const imageSrc = ev.image && ev.image !== '/assets/event-placeholder.jpg'
          ? ev.image
          : partyImages[idx % partyImages.length];
        return `
          <div class="event-card fade-in">
            <img src="${imageSrc}" class="event-img" alt="${escapeHTML(ev.title || ev.name || 'Party')}">
            <div class="event-details">
              <div class="event-title">${escapeHTML(ev.title || ev.name || 'Party')}</div>
              <div class="event-meta">${escapeHTML(ev.location || '')} ${ev.date ? '&bull; ' + escapeHTML(ev.date) : ''}</div>
              ${ev.price ? `<div class="event-meta">Price: ₹${escapeHTML(ev.price)}</div>` : ''}
              <a href="${ev.link || '#'}" class="card-link" target="_blank" rel="noopener">Details</a>
            </div>
          </div>
        `;
      }).join('');
    })
    .catch(() => {
      partiesList.innerHTML = '<div style="color:var(--text-muted);padding:2rem;">Failed to load parties.</div>';
    });
}

// --- Jobs Page ---
function loadJobs() {
  const jobsList = document.getElementById('jobs-list');
  jobsList.innerHTML = skeletonCards(4);
  fetch('https://fresher-jobs-1.onrender.com/scrape-jobs')
    .then(r => r.json())
    .then(data => {
      jobsList.classList.remove('skeleton-loader');
      // Use up to 6 default job images for missing images
      const jobImages = [
        'assets/job1.jpg',
        'assets/job2.jpg',
        'assets/job3.jpg',
        'assets/job4.jpg',
        'assets/job5.jpg',
        'assets/job6.jpg'
      ];
      jobsList.innerHTML = data.map((job, idx) => {
        const imageSrc = job.image && job.image !== '/assets/job-placeholder.jpg'
          ? job.image
          : jobImages[idx % jobImages.length];
        return `
          <div class="event-card fade-in">
            <img src="${imageSrc}" class="event-img" alt="${escapeHTML(job.title)}">
            <div class="event-details">
              <div class="event-title">${escapeHTML(job.title)}</div>
              <div class="event-meta"><strong>Company:</strong> ${escapeHTML(job.company)}</div>
              <div class="event-meta"><strong>Location:</strong> ${escapeHTML(job.location)}</div>
              <a href="${job.link}" class="card-link" target="_blank" rel="noopener">View</a>
            </div>
          </div>
        `;
      }).join('');
    })
    .catch(() => {
      jobsList.innerHTML = '<div style="color:var(--text-muted);padding:2rem;">Failed to load jobs.</div>';
    });
}

// --- Events Page ---
function loadEvents() {
  const eventsList = document.getElementById('events-list');
  eventsList.innerHTML = skeletonEventCards(4);
  // 6 custom event images for round-robin assignment
  const eventImages = [
    'assets/event1.jpg',
    'assets/event2.jpg',
    'assets/event3.jpg',
    'assets/event4.jpg',
    'assets/event5.jpg',
    'assets/event6.jpg'
  ];
  fetch('https://goa-events-api.onrender.com/api/events')
    .then(r => r.json())
    .then(events => {
      eventsList.classList.remove('skeleton-loader');
      eventsList.innerHTML = events.map((ev, idx) => {
        const title = ev.name || 'Event';
        const location = ev.venue || '-';
        const date = ev.date || '';
        const time = ev.time ? ` | ${ev.time}` : '';
        let link = ev.link || '#';
        if (link.startsWith('/')) link = 'https://allevents.in' + link;
        // Use event image if present, otherwise use round-robin event image
        const imageSrc = ev.image && ev.image !== '/assets/event-placeholder.jpg'
          ? ev.image
          : eventImages[idx % eventImages.length];
        return `
          <div class="event-card fade-in">
            <img src="${imageSrc}" class="event-img" alt="${escapeHTML(title)}">
            <div class="event-details">
              <div class="event-title">${escapeHTML(title)}</div>
              <div class="event-meta">${escapeHTML(location)}${date ? ' • ' + escapeHTML(date) : ''}${time}</div>
              <a href="${link}" class="card-link" target="_blank" rel="noopener">Details</a>
            </div>
          </div>
        `;
      }).join('');
    })
    .catch(() => {
      eventsList.innerHTML = '<div style="color:var(--text-muted);padding:2rem;">Failed to load events.</div>';
    });
}

// --- Hotels Page ---
function loadHotels() {
  const hotelsList = document.getElementById('hotels-list');
  hotelsList.innerHTML = skeletonCards(4);
  fetch('https://f8k8ut3941.execute-api.ap-south-1.amazonaws.com/goavarun')
    .then(r => r.json())
    .then(hotels => {
      hotelsList.classList.remove('skeleton-loader');
      // Use up to 6 default hotel images for missing images
      const hotelImages = [
        'assets/hotel1.jpg',
        'assets/hotel2.jpg',
        'assets/hotel3.jpg',
        'assets/hotel4.jpg',
        'assets/hotel5.jpg',
        'assets/hotel6.jpg'
      ];
      hotelsList.innerHTML = hotels.map((hotel, idx) => {
        const imageSrc = hotel.image && hotel.image !== '/assets/hotel-placeholder.jpg'
          ? hotel.image
          : hotelImages[idx % hotelImages.length];
        return `
          <div class="event-card fade-in">
            <img src="${imageSrc}" class="event-img" alt="${escapeHTML(hotel.name)}">
            <div class="event-details">
              <div class="event-title">${escapeHTML(hotel.name)}</div>
              <div class="event-meta"><strong>Location:</strong> ${escapeHTML(hotel.location)}</div>
              <div class="event-meta"><strong>Price:</strong> ₹${escapeHTML(hotel.price)}</div>
              <div class="event-meta"><strong>Availability:</strong> ${escapeHTML(hotel.availability)}</div>
              <a href="${hotel.link}" class="card-link" target="_blank" rel="noopener">Book</a>
            </div>
          </div>
        `;
      }).join('');
    })
    .catch(() => {
      hotelsList.innerHTML = '<div style="color:var(--text-muted);padding:2rem;">Failed to load hotels.</div>';
    });
}

// --- Alcohol Page ---
function loadAlcohol() {
  const alcoholList = document.getElementById('alcohol-list');
  if (!alcoholList) return;
  alcoholList.classList.remove('skeleton-loader');
  alcoholList.innerHTML = ALCOHOL_DATA.map(item => `
    <div class="event-card fade-in">
      <img src="${escapeHTML(item.image || '/assets/alcohol-placeholder.jpg')}" class="event-img" alt="${escapeHTML(item.name)}">
      <div class="event-details">
        <div class="event-title">${escapeHTML(item.name)}</div>
        <div class="event-meta"><strong>Volume:</strong> ${escapeHTML(item.volume || '-')}</div>
        <div class="event-meta"><strong>Price:</strong> ${escapeHTML(item.price || '-')}</div>
      </div>
    </div>
  `).join('');
}

// --- Skeleton Loader Helpers ---
function skeletonCards(n) {
  return Array(n).fill(0).map(() => `
    <div class="card">
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-btn"></div>
    </div>
  `).join('');
}
function skeletonEventCards(n) {
  return Array(n).fill(0).map(() => `
    <div class="event-card">
      <div class="skeleton skeleton-img"></div>
      <div class="event-details">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-btn"></div>
      </div>
    </div>
  `).join('');
}

// --- HTML Escape Helper ---
function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, function (c) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'})[c];
  });
}
