document.addEventListener("DOMContentLoaded", function() {

const phone = "27795882835";

const products = {
  // SINGLE ITEMS
  acsCED10ml: { name: "ACS Comfort Eye Drops - 10ml", price: 39.99, active: false },
  acsNBED10ml: { name: "ACS Natural Brightening Eye Drops - 10ml", price: 44.99, active: false },
  acsSAIOS360ml: { name: "ACS Softlens All-In-One Solution - 360ml", price: 69.99, active: false },
  activoviteVP60Cap: { name: "Activovite Value Pack - 60 Capsules", price: 139.99, active: false },
  actorvitKS200ml: { name: "ActorVit Kiddy Syrup - 200ml", price: 84.99, active: false },
  adcomayogelAS200ml: { name: "Adco-Mayogel Antacid Suspension - 200ml", price: 39.99, active: false },
  adcomayogelAS350ml: { name: "Adco-Mayogel Antacid Suspension - 350ml", price: 79.50, active: false },
  adcoN100ml: { name: "Adco-Napamol - 100ml", price: 19.50, active: false },
  alkafizzL60g: { name: "Alkafizz Lemon - 60g", price: 69.99, active: true },
  alkafizzMB60g: { name: "Alkafizz Mixed Berry - 60g", price: 69.99, active: true },
  alkafizzMB120g: { name: "Alkafizz Mixed Berry - 120g", price: 59.99, active: false },
  alphaCL200ml: { name: "Alpha Calamine Lotion - 200ml", price: 38.50, active: false },
  anusol12Sup: { name: "Anusol - 12 Suppositories", price: 131.50, active: false },
  aquaAC500g: { name: "Aqua Aqueous Cream - 500g", price: 27.50, active: false },
  ashtonparsonsIP20Sac: { name: "Ashton & Parsons Infant Powders - 20 Sachets", price: 39.99, active: false },
  aspenODFCS100ml: { name: "Aspen One Day Flu Cure Syrup - 100ml", price: 64.99, active: false },
  avogelP30Cap: { name: "A. Vogel Prostasan - 30 Capsules", price: 399.99, active: false },
  bbsm1Tab: { name: "Bang Bang Strongman - 1 Tablets", price: 33.90, active: false },
  bCalDMS30Tab: { name: "B-Cal-DM Swallow - 30 Tablets", price: 122.90, active: false },
  bCalDS30Tab: { name: "B-Cal-D Swallow - 30 Tablets", price: 109.50, active: false },
  benylin4FL200ml: { name: "Benylin 4 Flu Liquid - 200ml", price: 104.99, active: false },
  beroccaboost10Eff: { name: "Berocca Boost - 10 Effervescent", price: 84.99, active: false },
  beroccaEM60Cap: { name: "Berocca Expert Magnesium - 60 Capsules", price: 152.90, active: false },
  bepanthenBNCO100g: { name: "Bepanthen Baby Nappy Care Ointment - 100g", price: 249.99, active: false },
  blistexDLC7g: { name: "Blistex DCT Lip Care - 7g", price: 139.99, active: false },
  blistexDLM7g: { name: "Blistex DCT Lip Moisturiser - 7g", price: 99.99, active: false },
  borstolCRS50ml: { name: "Borstol Cough Remedy Syrup - 50ml", price: 34.99, active: false },
  borstolCRS100ml: { name: "Borstol Cough Remedy Syrup - 100ml", price: 59.99, active: false },
  burnshield10x10Single: { name: "Burnshield 10x10cm - Single", price: 34.50, active: false },
  calcvitaIS10Eff: { name: "Cal-C-Vita Immune Support - 10 Effervescent", price: 59.99, active: false },
  calpol24Tab: { name: "Calpol - 24 Tablets", price: 34.99, active: false },
  calpolPS100ml: { name: "Calpol Paediatric Suspension - 100ml", price: 64.99, active: true },
  calpolPS50ml: { name: "Calpol Paediatric Suspension - 50ml", price: 39.99, active: false },
  caltrateP30Tab: { name: "Caltrate Plus - 30 Tablets", price: 169.50, active: false },
  cancard30Tab: { name: "Cancard - 30 Tablets", price: 54.99, active: false },
  carebysparCR80Cot: { name: "Care by SPAR Cotton Rounds - 80 Cotton Rounds", price: 27.99, active: false },
  carebysparCWR50g: { name: "Care by SPAR Cotton Wool Roll - 50g", price: 15.99, active: false },
  carebysparCCBW500ml: { name: "Care by SPAR Cream Caress Body Wash - 500ml", price: 34.99, active: false },
  carebysparESBW500ml: { name: "Care by SPAR Evening Star Body Wash - 500ml", price: 34.99, active: false },
  carebysparPEBW500ml: { name: "Care by SPAR Pure Escape Body Wash - 500ml", price: 34.99, active: false },
  carebysparOWT2P200Tis: { name: "Care by SPAR Ocean White Tissues 2 Ply - 200 Tissues", price: 24.99, active: false },
  carebysparPJCB100ml: { name: "Care by SPAR Petroleum Jelly Cocoa Butter - 100ml", price: 19.99, active: false },
  carebysparPJO100ml: { name: "Care by SPAR Petroleum Jelly Original - 100ml", price: 19.99, active: false },
  carebysparRA50ml: { name: "Care by SPAR Roll-on Active - 50ml", price: 16.99, active: false },
  carebysparRC50ml: { name: "Care by SPAR Roll-on Confidence - 50ml", price: 16.99, active: false },
  caremenbysparA3BR4Raz: { name: "Care Men by SPAR Advance 3 Blade Razor - 4 Razors", price: 49.99, active: false },
  caremenbysparE5BR3Raz: { name: "Care Men by SPAR Extreme 5 Blade Razor - 3 Razors", price: 54.99, active: false },
  caremenbysparDG150ml: { name: "Care Men by SPAR Deodorant Glacier - 150ml", price: 25.99, active: false },
  caremenbysparDL150ml: { name: "Care Men by SPAR Deodorant Lumin - 150ml", price: 25.99, active: false },
  caremenbysparDS150ml: { name: "Care Men by SPAR Deodorant Stone - 150ml", price: 25.99, active: false },
  caremenbysparRB50ml: { name: "Care Men by SPAR Roll-on Bold - 50ml", price: 16.99, active: false },
  caremenbysparRControl50ml: { name: "Care Men by SPAR Roll-on Control - 50ml", price: 16.99, active: false },
  caremenbysparRCool50ml: { name: "Care Men by SPAR Roll-on Cool - 50ml", price: 16.99, active: false },
  caremenbysparSFM250ml: { name: "Care Men by SPAR Shaving Foam Moisturising - 250ml", price: 29.99, active: false },
  caremenbysparSFS250ml: { name: "Care Men by SPAR Shaving Foam Sensitive - 250ml", price: 29.99, active: false },
  caremenbysparSGAC500ml: { name: "Care Men by SPAR Shower Gel Aqua Cool - 500ml", price: 34.99, active: false },
  caremenbysparSGER500ml: { name: "Care Men by SPAR Shower Gel Energy Rush - 500ml", price: 34.99, active: false },
  caremenbysparSGES500ml: { name: "Care Men by SPAR Shower Gel Extreme Sport - 500ml", price: 34.99, active: false },
  centrumA30Tab: { name: "Centrum Adult - 30 Tablets", price: 144.99, active: false },
  centrumE30Tab: { name: "Centrum Energy - 30 Tablets", price: 179.99, active: false },
  centrumM30Tab: { name: "Centrum Men - 30 Tablets", price: 179.99, active: false },
  cepacolB24Loz: { name: "Cepacol Blackcurrant - 24 Lozenges", price: 59.99, active: false },
  cepacolHL24Loz: { name: "Cepacol Honey & Lemon - 24 Lozenges", price: 59.99, active: false },
  cepacolR24Loz: { name: "Cepacol Regular - 24 Lozenges", price: 59.99, active: false },
  cerumolED10ml: { name: "Cerumol Ear Drops - 10ml", price: 104.50, active: false },
  citrosoda30Sac: { name: "Citro-Soda Regular - 30 Sachets", price: 99.50, active: false },
  citrosodaC30Sac: { name: "Citro-Soda Cranberry - 30 Sachets", price: 134.99, active: false },
  citrosodaG60g: { name: "Citro-Soda Granules - 60g", price: 69.50, active: false },
  clereGO100ml: { name: "Clere Gly-co Oil - 100ml", price: 24.99, active: false },
  clereTO100ml: { name: "Clere Tissue Oil - 100ml", price: 24.99, active: false },
  clinicaMR25g: { name: "Clinica Muscle Rub - 25g", price: 27.50, active: false },
  contourP50Str: { name: "Contour Plus - 50 Strips", price: 164.90, active: false },
  crampease30Cap: { name: "Cramp Ease - 30 Capsules", price: 162.90, active: false },
  crecheguardCIMS200ml: { name: "Creche Guard Cherry Immune Multivitamin Syrup - 200ml", price: 184.99, active: false },
  deepheatR35g: { name: "Deep Heat Rub - 35g", price: 59.99, active: false },
  dermadineAO25g: { name: "Dermadine Antiseptic Ointment - 25g", price: 49.90, active: false },
  dermopalSS30L100ml: { name: "Dermopal Sunscreen SPF30 Lotion - 100ml", price: 89.99, active: false },
  deWitts16pil: { name: "De Witt's - 16 Pills", price: 40.90, active: false },
  disprinES16Tab: { name: "Disprin Extra Strength - 16 Tablets", price: 34.99, active: false },
  drLeePR2Pat: { name: "Dr. Lee Pain Relief - 2 Patches", price: 21.50, active: false },
  drLeePR6Pat: { name: "Dr. Lee Pain Relief - 6 Patches", price: 49.99, active: false },
  ds24MM30Cap: { name: "DS-24 Multivitamin & Mineral - 30 Capsules", price: 109.99, active: false },
  dulcolax10Tab: { name: "Dulcolax - 10 Tablets", price: 47.90, active: false },
  e45CT500g: { name: "E45 Cream Tub - 500g", price: 249.99, active: false },
  efferfluCIB20Eff: { name: "Efferflu C Immune Booster - 20 Effervescent", price: 109.99, active: true },
  eightTrekDO25g: { name: "8-Trek Drawing Ointment - 25g", price: 29.99, active: false },
  enoR10Sac: { name: "Eno Regular - 10 Sachets", price: 59.99, active: false },
  entiroPC10Tab: { name: "Entiro Probiotic Chews - 10 Tablets", price: 99.99, active: false },
  epimaxBJC400g: { name: "Epi-Max Baby & Junior Cream - 400g", price: 89.99, active: false },
  epimaxOC400g: { name: "Epi-Max Original Cream - 400g", price: 89.99, active: false },
  essentialeELC20Cap: { name: "Essentiale Extreme Liver Care - 20 Capsules", price: 64.99, active: false },
  essentialeELC50Cap: { name: "Essentiale Extreme Liver Care - 50 Capsules", price: 169.99, active: true },
  eucerinAB45g: { name: "Eucerin Aquaphor Balm - 45g", price: 119.99, active: false },
  ferofolIS30Cap: { name: "Ferofol Iron Supplement - 30 Capsules", price: 71.50, active: false },
  ferrousforteIS30Tab: { name: "Ferrous Forte Iron Supplement - 30 Tablets", price: 159.90, active: false },
  ferrousforteIVB12VC30Tab: { name: "Ferrous Forte Iron, Vitamin B12 & Vitamin C - 30 Tablets", price: 198.50, active: false },
  floSCSK: { name: "Flo Sinus Care - Starter Kit", price: 229.99, active: false },
  gastropectT100ml: { name: "Gastropect Toffee - 100ml", price: 49.50, active: false },
  gavisconDA12Sac: { name: "Gaviscon Double Action - 12 Sachets", price: 89.99, active: false },
  gavisconDA8Tab: { name: "Gaviscon Double Action - 8 Tablets", price: 24.90, active: false },
  gavisconDA24Tab: { name: "Gaviscon Double Action - 24 Tablets", price: 89.99, active: false },
  gavisconLA150ml: { name: "Gaviscon Liquid Aniseed - 150ml", price: 79.50, active: false },
  gavisconLP150ml: { name: "Gaviscon Liquid Peppermint - 150ml", price: 79.50, active: false },
  goVB3x10Eff: { name: "Go! Vitality Boost - 3 x 10 Effervescent", price: 109.99, active: false },
  grandpaHP12Sti: { name: "Grand-Pa Headache Powder - 12 Stick Packs", price: 39.99, active: false },
  grandpaHP38Sti: { name: "Grand-Pa Headache Powder - 38 Stick Packs", price: 94.99, active: false },
  hardrockC1Sac: { name: "Hard Rock Coffee - 1 Sachet", price: 45.90, active: false },
  hedelixCS100ml: { name: "Hedelix Cough Syrup - 100ml", price: 114.99, active: false },
  himalayaM50Tab: { name: "Himalaya Mentat - 50 Tablets", price: 129.99, active: false },
  himalayaM100ml: { name: "Himalaya Mentat - 100ml", price: 129.99, active: false },
  himalayaP100Tab: { name: "Himalaya Pilex - 100 Tablets", price: 109.90, active: false },
  hlalaUphilileIS30Cap: { name: "Hlala Uphilile Immune Support- 30 Capsules", price: 76.90, active: false },
  iberogastOL20ml: { name: "Iberogast Oral Liquid - 20ml", price: 99.99, active: false },
  iberogastOL50ml: { name: "Iberogast Oral Liquid - 50ml", price: 259.99, active: false },
  johnsonsBO125ml: { name: "Johnson's Baby Oil - 125ml", price: 34.99, active: false },
  johnsonsBWES56Wip: { name: "Johnson's Baby Wipes Extra Sensitive - 56 Wipes", price: 29.99, active: true },
  kalvoquick4kg: { name: "Kalvoquick - 4kg", price: 324.50, active: false },
  karvolDI10Cap: { name: "Karvol Decongestant Inhalation - 10 Capsules", price: 89.99, active: false },
  kezS80ml: { name: "Kez Shampoo - 80ml", price: 95.50, active: false },
  krokoCCR15g: { name: "Kroko Corn and Callus Remover - 15g", price: 50.50, active: false },
  lacsonS150ml: { name: "Lacson Syrup - 150ml", price: 69.99, active: false },
  lennonHD20ml: { name: "Lennon Haarlemensis Drops - 20ml", price: 32.99, active: false },
  lifegainV300g: { name: "Lifegain Vanilla - 300g", price: 215.50, active: false },
  linctagonCC20Eff: { name: "Linctagon-C Cherry - 20 Effervescent", price: 129.99, active: false },
  linctagonCO12Eff: { name: "Linctagon-C Orange - 12 Effervescent", price: 119.99, active: false },
  linctagonCO20Eff: { name: "Linctagon-C Orange - 20 Effervescent", price: 159.99, active: true },
  linctagonCJCFS100ml: { name: "Linctagon-C Junior Cold & Flu Syrup - 100ml", price: 79.99, active: false },
  linctagonCJB12Eff: { name: "Linctagon-C Junior Berry - 12 Effervescent", price: 104.99, active: false },
  linctagonCJO12Eff: { name: "Linctagon-C Junior Orange - 12 Effervescent", price: 149.99, active: false },
  linctagonCL12Lol: { name: "Linctagon Cherry Lollies - 12 Lollies", price: 69.99, active: false },
  linctagonCPN200O12Eff: { name: "Linctagon-C Plus NAC200 Orange - 12 Effervescent", price: 169.99, active: false },
  linctagonCS150ml: { name: "Linctagon Cough Syrup - 150ml", price: 119.99, active: true },
  linctagonF20Cap: { name: "Linctagon Forte - 20 Capsules", price: 104.99, active: false },
  lungshieldDIS30Eff: { name: "LungShield Daily Immune Support - 30 Effervescent", price: 159.99, active: false },
  marshallsED20ml: { name: "Marshalls Earache Drops - 20ml", price: 39.90, active: false },
  marshallsTD10ml: { name: "Marshalls Toothache Drops - 10ml", price: 39.99, active: false },
  medEEnlarge30Cap: { name: "Med-E-Enlarge - 30 Capsules", price: 135.50, active: false },
  medlemonC8Sac: { name: "Med-Lemon Cherry - 8 Sachets", price: 69.99, active: false },
  medlemonL8Sac: { name: "Med-Lemon Lemon - 8 Sachets", price: 69.99, active: false },
  medlemonO8Sac: { name: "Med-Lemon Original - 8 Sachets", price: 59.99, active: false },
  menacal730Tab: { name: "MenaCal 7 - 30 Tablets", price: 139.90, active: false },
  muthiWenyoniA75ml: { name: "Muthi Wenyoni Antacid - 75ml", price: 33.50, active: false },
  nativaCC60Tab: { name: "Nativa CalMag Complex - 60 Tablets", price: 89.50, active: false },
  nativaMFM60Cap: { name: "Nativa Multivitamin for Men - 60 Capsules", price: 164.99, active: false },
  nativaPS60Cap: { name: "Nativa Prostate Support - 60 Capsules", price: 229.99, active: false },
  nativaVC30Cap: { name: "Nativa Vitamin C - 30 Capsules", price: 74.99, active: false },
  naturaR150Tab: { name: "Natura Rescue - 150 Tablets", price: 139.99, active: false },
  niveaMDBL400ml: { name: "Nivea Men Deep Body Lotion - 400ml", price: 74.99, active: false },
  niveaMCKR50ml: { name: "Nivea Men Cool Kick Roll-on - 50ml", price: 29.99, active: false },
  niveaMIBWR50ml: { name: "Nivea Men Invisible Black & White Roll-on - 50ml", price: 29.99, active: false },
  niveaMSSG250ml: { name: "Nivea Men Sensitive Shaving Gel - 250ml", price: 94.99, active: false },
  niveaSKS50TS250ml: { name: "Nivea Sun Kids SPF50 Trigger Spray - 250ml", price: 174.99, active: true },
  niveaSS50TS250ml: { name: "Nivea Sun SPF50 Trigger Spray - 250ml", price: 174.99, active: true },
  nurofenFC4O100ml: { name: "Nurofen for Children 4% Orange - 100ml", price: 139.99, active: false },
  nurofenFC4S100ml: { name: "Nurofen for Children 4% Strawberry - 100ml", price: 139.99, active: false },
  nutripureBAMG60Gum: { name: "NutriPure Berries Adult Multivitamin Gummies - 60 Gummies", price: 139.99, active: false },
  nutripureMAG60Gum: { name: "NutriPure Magnesium Adult Gummies - 60 Gummies", price: 179.99, active: false },
  optiveFED10ml: { name: "Optive Fusion Eye Drops - 10ml", price: 142.99, active: false },
  osteoezeG90Cap: { name: "OsteoEze Gold - 90 Capsules", price: 279.99, active: false },
  panado20Cap: { name: "Panado - 20 Capsules", price: 54.99, active: true },
  panado24Tab: { name: "Panado Spartan Pack - 24 Tablets", price: 29.99, active: false },
  panadoBP24Tab: { name: "Panado Blister Pack - 24 Tablets", price: 29.99, active: false },
  panadoPSPM50ml: { name: "Panado Peppermint Paediatric Syrup - 50ml", price: 34.99, active: false },
  panadoPSSB50ml: { name: "Panado Strawberry Paediatric Syrup - 50ml", price: 34.99, active: false },
  panadoPSPM100ml: { name: "Panado Peppermint Paediatric Syrup - 100ml", price: 54.99, active: false },
  panadoPSPMASF100ml: { name: "Panado Peppermint Paediatric Syrup Alcohol & Sugar Free - 100ml", price: 54.99, active: false },
  panadoPSSB100ml: { name: "Panado Strawberry Paediatric Syrup - 100ml", price: 54.99, active: false },
  pcC10Eff: { name: "PC Calcium 500 - 10 Effervescent", price: 33.50, active: false },
  pharmacyatsparAC30Cap: { name: "Pharmacy at SPAR Activated Charcoal - 30 Capsules", price: 44.99, active: false },
  pharmacyatsparAC500g: { name: "Pharmacy at SPAR Aqueous Cream - 500g", price: 24.99, active: false },
  pharmacyatsparC60Cap: { name: "Pharmacy at SPAR Collagen - 60 Capsules", price: 89.99, active: false },
  pharmacyatsparBP3Pla: { name: "Pharmacy at SPAR Boil Plasters - 3 Plasters", price: 19.90, active: false },
  pharmacyatsparCP20Pla: { name: "Pharmacy at SPAR Clear Plasters - 20 Plasters", price: 10.99, active: false },
  pharmacyatsparKP20Pla: { name: "Pharmacy at SPAR Kids Plasters - 20 Plasters", price: 14.99, active: false },
  pharmacyatsparSeP20Pla: { name: "Pharmacy at SPAR Sensitive Plasters - 20 Plasters", price: 10.99, active: false },
  pharmacyatsparShP20Pla: { name: "Pharmacy at SPAR Sheer Plasters - 20 Plasters", price: 10.99, active: false },
  pharmacyatsparWP20Pla: { name: "Pharmacy at SPAR Waterproof Plasters - 20 Plasters", price: 14.99, active: false },
  pharmacyatsparCTBeige5cmx45m: { name: "Pharmacy at SPAR Cohesive Tape Beige - 5cmx4.5m", price: 29.99, active: false },
  pharmacyatsparCTBeige75cmx45m: { name: "Pharmacy at SPAR Cohesive Tape Beige - 7.5cmx4.5m", price: 34.99, active: false },
  pharmacyatsparCTBlack5cmx45m: { name: "Pharmacy at SPAR Cohesive Tape Black - 5cmx4.5m", price: 29.99, active: false },
  pharmacyatsparFATK: { name: "Pharmacy at SPAR First Aid Travel Kit", price: 189.99, active: true },
  pharmacyatsparFM60Cap: { name: "Pharmacy at SPAR Family Multivitamin - 60 Capsules", price: 79.99, active: false },
  pharmacyatsparHABK: { name: "Pharmacy at SPAR Handy Aid - Burn Kit", price: 64.99, active: true },
  pharmacyatsparHAPK: { name: "Pharmacy at SPAR Handy Aid - Plaster Kit", price: 64.99, active: true },
  pharmacyatsparIS30Cap: { name: "Pharmacy at SPAR Chelated Iron Supplement - 30 Capsules", price: 69.99, active: false },
  pharmacyatsparKMGR60Gum: { name: "Pharmacy at SPAR Kids Multivitamin Gummies Raspberry - 60 Gummies", price: 59.99, active: true },
  pharmacyatsparKSUSLXLXXL1: { name: "Pharmacy at SPAR Knee Support Universal Size L/XL/XXL - 1", price: 134.99, active: false },
  pharmacyatsparKSUSSML1: { name: "Pharmacy at SPAR Knee Support Universal Size S/M/L - 1", price: 134.99, active: false },
  pharmacyatsparKTBBeige50mmx5m: { name: "Pharmacy at SPAR Kinesiology Tape Box Beige - 50mm x 5m", price: 89.99, active: false },
  pharmacyatsparKTBBlack50mmx5m: { name: "Pharmacy at SPAR Kinesiology Tape Box Black - 50mm x 5m", price: 89.99, active: false },
  pharmacyatsparKTBBlue50mmx5m: { name: "Pharmacy at SPAR Kinesiology Tape Box Blue - 50mm x 5m", price: 89.99, active: false },
  pharmacyatsparLS20Cap: { name: "Pharmacy at SPAR Liver Support - 20 Capsules", price: 49.99, active: false },
  pharmacyatsparP10Cap: { name: "Pharmacy at SPAR Probiotic - 10 Capsules", price: 39.99, active: true },
  pharmacyatsparP30Cap: { name: "Pharmacy at SPAR Probiotic - 30 Capsules", price: 89.99, active: false },
  pharmacyatsparVBC60Cap: { name: "Pharmacy at SPAR Vitamin B-Complex - 60 Capsules", price: 79.99, active: false },
  phippsMM100ml: { name: "Phipp's Milk of Magnesia - 100ml", price: 64.50, active: false },
  pregomegaP30Tab: { name: "PregOmega Plus - 30 Day Pack Tablets", price: 264.99, active: false },
  pregomegaPS30Tab: { name: "PregOmega Pregnancy Support - 30 Day Pack Tablets", price: 309.99, active: false },
  prepDPC100g: { name: "Prep Derma Protective Cream - 100g", price: 84.99, active: false },
  probifloraIDR3S30Cap: { name: "ProbiFlora Infant Drops Regular 3 Strain - 5ml", price: 139.99, active: false },
  probifloraIR9S30Cap: { name: "ProbiFlora Intensive Rescue 9 Strain - 30 Capsules", price: 154.99, active: false },
  probifloraIR9S60Cap: { name: "ProbiFlora Intensive Rescue 9 Strain - 60 Capsules", price: 259.99, active: false },
  probifloraJEFB30Che: { name: "ProbiFlora Junior Everyday Flora Balance - 30 Chew Tablets", price: 114.99, active: false },
  procydin60Cap: { name: "Procydin - 60 Capsules", price: 144.99, active: false },
  progastCC10Cap: { name: "Progast Colon Cleanse - 10 Capsules", price: 64.99, active: false },
  prospanCS100ml: { name: "Prospan Cough Syrup - 100ml", price: 87.90, active: false },
  prostavorPH60Cap: { name: "Prostavor Prostate Health - 60 Capsules", price: 199.99, active: false },
  quadroferIS30Sac: { name: "Quadrofer Iron Supplement - 30 Sachets", price: 354.90, active: false },
  rehidratB1Sac: { name: "Rehidrat Blackcurrant - 1 Sachet", price: 17.99, active: true },
  rehidratO1Sac: { name: "Rehidrat Orange - 1 Sachet", price: 17.99, active: true },
  rehidratRLL1Sac: { name: "Rehidrat Reload Lemon & Lime - 1 Sachet", price: 17.99, active: false },
  rehidratSN1Sac: { name: "Rehidrat Sport Naartjie - 1 Sachet", price: 17.99, active: true },
  rehidratB6Sac: { name: "Rehidrat Blackcurrant - 6 Sachets", price: 79.99, active: false },
  rehidratO6Sac: { name: "Rehidrat Orange - 6 Sachets", price: 79.99, active: false },
  reitzerACJ500g: { name: "Reitzer Aqueous Cream Jar - 500g", price: 34.99, active: false },
  rennieAP24Che: { name: "Rennie Antacid Peppermint - 24 Chew tablets", price: 44.99, active: false },
  scottsEO100ml: { name: "Scott's Emulsion Orange - 100ml", price: 77.90, active: false },
  scottsER100ml: { name: "Scott's Emulsion Regular - 100ml", price: 77.90, active: false },
  scottsEO200ml: { name: "Scott's Emulsion Orange - 200ml", price: 129.99, active: false },
  slowmag30Cap: { name: "Slow-Mag - 30 Capsules", price: 164.99, active: false },
  slowmag10Eff: { name: "Slow-Mag - 10 Effervescent", price: 79.99, active: false },
  slowmag30Tab: { name: "Slow-Mag - 30 Tablets", price: 117.50, active: false },
  smectaGCC12Sac: { name: "SmectaGo Chocolate-Caramel - 12 Sachets", price: 174.99, active: true },
  smectaO10Sac: { name: "Smecta Orange - 10 Sachets", price: 109.99, active: true },
  smectaS10Sac: { name: "Smecta Strawberry - 10 Sachets", price: 109.99, active: true },
  soflax20Tab: { name: "Soflax - 20 Tablets", price: 59.99, active: true },
  sparAC500g: { name: "SPAR Aqueous Cream - 500g", price: 24.99, active: false },
  sparAI10Pan: { name: "SPAR Adult Incontinence - 10 Pants", price: 139.50, active: false },
  sparAI10Sli: { name: "SPAR Adult Incontinence - 10 Slips", price: 139.50, active: false },
  sparGR125g: { name: "SPAR Gummy Rings - 125g", price: 21.99, active: true },
  sparGSBL175g: { name: "SPAR Germex Soap Bergamont and Lime - 175g", price: 11.99, active: false },
  sparGSH175g: { name: "SPAR Germex Soap Herbal - 175g", price: 11.99, active: false },
  sparGSSM175g: { name: "SPAR Germex Soap Sea Mist - 175g", price: 11.99, active: false },
  sparGSS175g: { name: "SPAR Germex Soap Sport - 175g", price: 11.99, active: false },
  sparIRA150ml: { name: "SPAR Insect Repellant Aerosol - 150ml", price: 69.99, active: false },
  sparIRC100ml: { name: "SPAR Insect Repellant Cream - 100ml", price: 69.99, active: true },
  sparIRPB200ml: { name: "SPAR Insect Repellant Pump Bottle - 200ml", price: 69.99, active: false },
  sparIRS30g: { name: "SPAR Insect Repellant Stick - 30g", price: 44.99, active: true },
  sparJH65g: { name: "SPAR Jelly Hearts - 65g", price: 8.99, active: true },
  sparLW24Wip: { name: "SPAR Lens Wipes - 24 Wipes", price: 19.99, active: true },
  sparPCP40Pan: { name: "SPAR Petals Classic Pantyliners - 40 Pantyliners", price: 22.99, active: false },
  sparPHM70g: { name: "SPAR Pretzels Honey & Mustard - 70g", price: 21.99, active: true },
  sparPMNP16Tam: { name: "SPAR Petals Maxi Nights Pads - 8 Pads", price: 19.99, active: false },
  sparPMulti: { name: "SPAR Petals Multipack", price: 22.99, active: false },
  sparPRT16Tam: { name: "SPAR Petals Regular Tampons - 16 Tampons", price: 22.99, active: false },
  sparPT10Tis: { name: "SPAR Pocket Tissues - 10 Tissues", price: 24.99, active: false },
  sparSGC200ml: { name: "SPAR Shaving Gel Cool - 200ml", price: 59.99, active: false },
  sparSGS200ml: { name: "SPAR Shaving Gel Sensitive - 200ml", price: 59.99, active: false },
  sparsolaAG125ml: { name: "SPAR Sola Aftersun Gel - 125ml", price: 64.99, active: false },
  sparsolaATS250ml: { name: "SPAR Sola Aftersun Trigger Spray - 250ml", price: 59.99, active: false },
  sparTT2P18Rol: { name: "SPAR Toilet Tissue 2 Ply - 18 Rolls", price: 119.90, active: false },
  sterimarBNHS50ml: { name: "Sterimar Baby Nasal Hygiene Spray - 50ml", price: 194.99, active: false },
  sterimarNHS50ml: { name: "Sterimar Nasal Hygiene Spray - 50ml", price: 159.99, active: false },
  strepsilsEM24Loz: { name: "Strepsils Eucalyptus Menthol - 24 Lozenges", price: 69.50, active: false },
  strepsilsHL24Loz: { name: "Strepsils Honey & Lemon - 24 Lozenges", price: 79.99, active: false },
  strepsilsOVC24Loz: { name: "Strepsils Orange with Vitamin C - 24 Lozenges", price: 69.50, active: false },
  strepsilsO24Loz: { name: "Strepsils Original - 24 Lozenges", price: 69.50, active: false },
  strepsilsWG24Loz: { name: "Strepsils Warm Ginger - 24 Lozenges", price: 69.50, active: false },
  strepsilsHL8Loz: { name: "Strepsils Honey & Lemon - 8 Lozenges", price: 43.50, active: false },
  strepsilsOVC8Loz: { name: "Strepsils Orange with Vitamin C - 8 Lozenges", price: 43.50, active: false },
  sudocremBC125g: { name: "Sudocrem Barrier Cream - 125g", price: 124.99, active: false },
  suponaA385ml: { name: "Supona Aerosol - 385ml", price: 255.50, active: false },
  tabardA150ml: { name: "Tabard Aerosol - 150ml", price: 109.99, active: true },
  tabardL150ml: { name: "Tabard Lotion - 150g", price: 109.99, active: true },
  teejelG10g: { name: "Teejel Gel - 10g", price: 61.50, active: false },
  telamentPCD30ml: { name: "Telament Paediatric Colic Drops - 30ml", price: 139.90, active: false },
  thriveA90Cap: { name: "Thrive Alkaline - 90 Capsules", price: 119.90, active: false },
  thriveJC60Tab: { name: "Thrive Joint Complex - 60 Tablets", price: 169.50, active: false },
  tibbBSVR50g: { name: "Tibb Black Seed Vapour Rub - 50g", price: 74.99, active: false },
  tibbS24Loz: { name: "Tibb Septogard - 24 Lozenges", price: 64.99, active: false },
  tibbS60Tab: { name: "Tibb Septogard - 60 Tablets", price: 159.99, active: false },
  tibbSA60Tab: { name: "Tibb Stress-away - 60 Tablets", price: 164.99, active: false },
  tibbSS100ml: { name: "Tibb Septogard Syrup - 100ml", price: 129.99, active: false },
  transact5Pat: { name: "Transact - 5 Patches", price: 104.99, active: false },
  twinsaverFM36Tis: { name: "Twinsaver for Men - 36 Tissues", price: 29.99, active: false },
  ulsanic20Tab: { name: "Ulsanic - 20 Tablets", price: 153.50, active: false },
  ultimagA10Eff: { name: "Ultimag Advanced - 10 Effervescent", price: 77.50, active: false },
  uvukahlalePP1kg: { name: "Uvukahlale Power Porridge - 1kg", price: 69.99, active: false },
  usnFGA60Tab: { name: "USN Fast Grow Aminos - 60 Tablets", price: 134.99, active: false },
  usnPCMP200g: { name: "USN Pure Creatine Monohydrate Powder - 200g", price: 189.99, active: false },
  vascamenU30Tab: { name: "Vascamen Ultra - 30 Tablets", price: 189.99, active: false },
  vasq1030Cap: { name: "VasQ10 - 30 Capsules", price: 189.99, active: false },
  venavine30Cap: { name: "Venavine - 30 Capsules", price: 224.50, active: false },
  vicksAWDCS200ml: { name: "Vicks Acta Plus Wet + Dry Cough Syrup - 200ml", price: 104.99, active: false },
  vicksAWDCS50ml: { name: "Vicks Acta Plus Wet + Dry Cough Syrup - 50ml", price: 43.50, active: false },
  vicksBJ45g: { name: "Vicks BabyRub Jar - 45g", price: 49.99, active: false },
  vicksVJ50g: { name: "Vicks VapoRub Jar - 50g", price: 64.99, active: false },
  vitalMC90Tab: { name: "Vital Magnesium Complex - 90 Tablets", price: 149.99, active: true },
  vitalO31000mg30Cap: { name: "Vital Omega 3 1000mg - 30 Capsules", price: 114.99, active: false },
  vitatechWP3x30Tab: { name: "Vitatech Women's Pack - 3x30 Tablets", price: 149.99, active: false },
  voltarenE20g: { name: "Voltaren Emulgel - 20g", price: 73.50, active: false },
  voltarenE50g: { name: "Voltaren Emulgel - 50g", price: 129.99, active: false },
  voltarenE12H50g: { name: "Voltaren Emulgel 12 Hour - 50g", price: 229.99, active: false },
  wintergreenO25g: { name: "Wintergreen Ointment - 25g", price: 30.50, active: false },
  woodsAGPCS100ml: { name: "Woods for Adults Great Peppermint Cure Syrup - 100ml", price: 64.99, active: false },
  woodsCPCCMS50ml: { name: "Woods for Children Peppermint Cure Cough Mixture Syrup - 50ml", price: 44.99, active: false },

  // VALUE PACKS OR BUY ONE GET ONE
  linctagonCN200Value1plus1: { name: "Linctagon-C NAC200 Buy 1 Get 1 Free", price: 139.99, active: false, bogo: true },
  osteoezeGoldValue90plus30Cap: { name: "OsteoEze Gold - 90 + 30 Capsules", price: 279.90, active: false },
  pharmacyatsparIVP: { name: "Pharmacy at SPAR Immune Value Pack - Vit C + D + Zinc", price: 149.99, active: false },
  sparsolaSPF50Value200plus70ml: { name: "SPAR Sola SPF50 Spray - 200 + 70ml", price: 124.99, active: false },
  zambukOValue1plus17g: { name: "Zam-Buk Ointment Buy 1 Get 1 Free - 7g", price: 11.99, active: false, bogo: true },
  zambukOHValue1plus17g: { name: "Zam-Buk Ointment Heritage Buy 1 Get 1 Free - 7g", price: 11.99, active: false, bogo: true }
};

let order = {};

const grid = document.getElementById("productGrid");

for (let key in products) {
  
  if (!products[key].active) continue;
  
  const product = products[key];

  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="price">Only<br>R${product.price.toFixed(2)}</div>
    <img src="images/${key}.png">
    <div class="name">${product.name}</div>
    <div class="qty">
      <button onclick="changeQty('${key}',-1)">−</button>
      <span id="qty-${key}">0</span>
      <button onclick="changeQty('${key}',1)">+</button>
    </div>
  `;

  grid.appendChild(card);
}

window.changeQty = function(key, delta) {
  order[key] = (order[key] || 0) + delta;
  if (order[key] < 0) order[key] = 0;
  document.getElementById("qty-" + key).innerText = order[key];
}

window.sendOrder = function() {
  let message = "Hello, I would like to order:\n";
  let total = 0;
  let hasItems = false;

  for (let key in order) {
    if (order[key] > 0) {
      message += `- ${products[key].name} x${order[key]}\n`;
      if (products[key].bogo) {
        const qty = order[key];
        const chargedQty = Math.ceil(qty / 2);
        total += products[key].price * chargedQty;
      } else {
        total += products[key].price * order[key];
      }
      hasItems = true;
    }
  }

  if (!hasItems) {
    alert("Please select at least one item.");
    return;
  }

  const selectedMethod = document.querySelector('input[name="method"]:checked');
  const method = selectedMethod.value;

  if (method === "delivery") {

    const street = document.getElementById("street").value.trim();
    const suburb = document.getElementById("suburb").value.trim();
    const city = document.getElementById("city").value.trim();
    const zone = document.querySelector('input[name="zone"]:checked');

    if (!street || !suburb || !city || !zone) {
      alert("Please complete delivery details.");
      return;
    }

    message += `\n\nDelivery Address:\n${street}\n${suburb}\n${city}`;

    message += zone.value === "free"
      ? "\nDelivery: 0–5 km (Free)"
      : "\nDelivery: 5+ km (Calculated by pharmacist)";
  }

  message += `\n\nTotal: R${total.toFixed(2)}`;

  window.open(
    "https://wa.me/" + phone + "?text=" + encodeURIComponent(message),
    "_blank"
  );
}

const methodRadios = document.querySelectorAll('input[name="method"]');
const deliveryBox = document.getElementById("deliveryOptions");

function toggleDelivery() {
  const selected = document.querySelector('input[name="method"]:checked');
  if (!selected) return;

  deliveryBox.style.display =
    selected.value === "delivery" ? "block" : "none";
}

methodRadios.forEach(radio => {
  radio.addEventListener("change", toggleDelivery);
});

toggleDelivery();

});
