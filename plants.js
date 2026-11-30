// Draft educational botanical reference catalog; not a validated AI dataset.
const plants = [
  {
    "id": 1,
    "name": "Akapulko",
    "scientific": "Senna alata",
    "category": "Medicinal",
    "description": "Shrub with paired leaflets and upright yellow flower spikes."
  },
  {
    "id": 2,
    "name": "Ampalaya",
    "scientific": "Momordica charantia",
    "category": "Medicinal",
    "description": "Climbing vine with deeply lobed leaves and rough bitter fruits."
  },
  {
    "id": 3,
    "name": "Bawang (Garlic)",
    "scientific": "Allium sativum",
    "category": "Medicinal",
    "description": "Bulb-forming herb with narrow leaves and aromatic cloves."
  },
  {
    "id": 4,
    "name": "Bayabas (Guava)",
    "scientific": "Psidium guajava",
    "category": "Medicinal",
    "description": "Small tree with opposite leaves, distinct veins and edible fruits."
  },
  {
    "id": 5,
    "name": "Lagundi",
    "scientific": "Vitex negundo",
    "category": "Medicinal",
    "description": "Shrub with palmately compound leaves and small violet flowers."
  },
  {
    "id": 6,
    "name": "Niyog-niyogan",
    "scientific": "Combretum indicum",
    "category": "Medicinal",
    "description": "Climber with elongated leaves and flowers that change color."
  },
  {
    "id": 7,
    "name": "Sambong",
    "scientific": "Blumea balsamifera",
    "category": "Medicinal",
    "description": "Aromatic shrub with elongated hairy leaves."
  },
  {
    "id": 8,
    "name": "Tsaang-gubat",
    "scientific": "Ehretia microphylla",
    "category": "Medicinal",
    "description": "Small woody shrub with dark green leaves and white flowers."
  },
  {
    "id": 9,
    "name": "Ulasimang bato (Pansit-pansitan)",
    "scientific": "Peperomia pellucida",
    "category": "Medicinal",
    "description": "Small succulent herb with translucent stems and heart-shaped leaves."
  },
  {
    "id": 10,
    "name": "Yerba buena",
    "scientific": "Mentha × villosa",
    "category": "Medicinal",
    "description": "Aromatic mint with opposite leaves and square stems; local names vary."
  },
  {
    "id": 11,
    "name": "Oregano",
    "scientific": "Coleus amboinicus",
    "category": "Herb",
    "description": "Aromatic herb with thick hairy scalloped leaves."
  },
  {
    "id": 12,
    "name": "Tanglad (Lemongrass)",
    "scientific": "Cymbopogon citratus",
    "category": "Herb",
    "description": "Clumping grass with long narrow leaves and lemon-like scent."
  },
  {
    "id": 13,
    "name": "Luya (Ginger)",
    "scientific": "Zingiber officinale",
    "category": "Spice",
    "description": "Rhizomatous herb with narrow leaves and aromatic underground stems."
  },
  {
    "id": 14,
    "name": "Luyang dilaw (Turmeric)",
    "scientific": "Curcuma longa",
    "category": "Spice",
    "description": "Broad-leaved herb with orange-yellow rhizomes."
  },
  {
    "id": 15,
    "name": "Sweet basil",
    "scientific": "Ocimum basilicum",
    "category": "Herb",
    "description": "Aromatic herb with opposite oval leaves and terminal flower spikes."
  },
  {
    "id": 16,
    "name": "Holy basil",
    "scientific": "Ocimum tenuiflorum",
    "category": "Herb",
    "description": "Branched aromatic herb with slightly toothed leaves."
  },
  {
    "id": 17,
    "name": "Wansoy (Coriander)",
    "scientific": "Coriandrum sativum",
    "category": "Herb",
    "description": "Soft-stemmed herb with divided leaves and small pale flowers."
  },
  {
    "id": 18,
    "name": "Parsley",
    "scientific": "Petroselinum crispum",
    "category": "Herb",
    "description": "Culinary herb with divided flat or curled leaves."
  },
  {
    "id": 19,
    "name": "Dill",
    "scientific": "Anethum graveolens",
    "category": "Herb",
    "description": "Slender herb with feathery leaves and yellow flower clusters."
  },
  {
    "id": 20,
    "name": "Fennel",
    "scientific": "Foeniculum vulgare",
    "category": "Herb",
    "description": "Aromatic herb with finely divided leaves and yellow umbels."
  },
  {
    "id": 21,
    "name": "Malunggay",
    "scientific": "Moringa oleifera",
    "category": "Tree",
    "description": "Fast-growing tree with many small leaflets and long slender pods."
  },
  {
    "id": 22,
    "name": "Kangkong",
    "scientific": "Ipomoea aquatica",
    "category": "Vegetable",
    "description": "Trailing aquatic herb with hollow stems and elongated leaves."
  },
  {
    "id": 23,
    "name": "Alugbati",
    "scientific": "Basella alba",
    "category": "Vegetable",
    "description": "Climbing vegetable with thick succulent leaves."
  },
  {
    "id": 24,
    "name": "Saluyot",
    "scientific": "Corchorus olitorius",
    "category": "Vegetable",
    "description": "Upright herb with elongated toothed leaves."
  },
  {
    "id": 25,
    "name": "Talinum",
    "scientific": "Talinum fruticosum",
    "category": "Vegetable",
    "description": "Soft-stemmed herb with fleshy leaves and pink flowers."
  },
  {
    "id": 26,
    "name": "Pako",
    "scientific": "Diplazium esculentum",
    "category": "Vegetable",
    "description": "Fern with divided fronds and curled developing shoots."
  },
  {
    "id": 27,
    "name": "Kamote (Sweet potato)",
    "scientific": "Ipomoea batatas",
    "category": "Vegetable",
    "description": "Trailing vine with variable heart-shaped or lobed leaves."
  },
  {
    "id": 28,
    "name": "Gabi (Taro)",
    "scientific": "Colocasia esculenta",
    "category": "Vegetable",
    "description": "Large-leaved herb with shield-like leaves and underground corms."
  },
  {
    "id": 29,
    "name": "Pechay",
    "scientific": "Brassica rapa subsp. chinensis",
    "category": "Vegetable",
    "description": "Leafy vegetable with broad green blades and pale stalks."
  },
  {
    "id": 30,
    "name": "Mustasa",
    "scientific": "Brassica juncea",
    "category": "Vegetable",
    "description": "Leafy herb with toothed leaves and yellow flowers."
  },
  {
    "id": 31,
    "name": "Mangga (Mango)",
    "scientific": "Mangifera indica",
    "category": "Fruit",
    "description": "Evergreen tree with elongated glossy leaves and fleshy fruits."
  },
  {
    "id": 32,
    "name": "Papaya",
    "scientific": "Carica papaya",
    "category": "Fruit",
    "description": "Soft-stemmed plant with large deeply divided leaves."
  },
  {
    "id": 33,
    "name": "Saging (Banana)",
    "scientific": "Musa acuminata",
    "category": "Fruit",
    "description": "Large herb with overlapping leaf sheaths and elongated leaves."
  },
  {
    "id": 34,
    "name": "Kalamansi",
    "scientific": "Citrus × microcarpa",
    "category": "Fruit",
    "description": "Small citrus tree with fragrant leaves and round acidic fruits."
  },
  {
    "id": 35,
    "name": "Dalandan",
    "scientific": "Citrus × aurantium",
    "category": "Fruit",
    "description": "Citrus tree with glossy leaves and aromatic fruits."
  },
  {
    "id": 36,
    "name": "Suha (Pomelo)",
    "scientific": "Citrus maxima",
    "category": "Fruit",
    "description": "Citrus tree with broad leaves and large thick-rinded fruits."
  },
  {
    "id": 37,
    "name": "Guyabano (Soursop)",
    "scientific": "Annona muricata",
    "category": "Fruit",
    "description": "Small tree with glossy leaves and soft-spined fruits."
  },
  {
    "id": 38,
    "name": "Atis (Sugar apple)",
    "scientific": "Annona squamosa",
    "category": "Fruit",
    "description": "Small tree with narrow leaves and segmented fruits."
  },
  {
    "id": 39,
    "name": "Langka (Jackfruit)",
    "scientific": "Artocarpus heterophyllus",
    "category": "Fruit",
    "description": "Tropical tree with glossy leaves and large compound fruits."
  },
  {
    "id": 40,
    "name": "Santol",
    "scientific": "Sandoricum koetjape",
    "category": "Fruit",
    "description": "Tropical tree with three-part leaves and round yellowish fruits."
  },
  {
    "id": 41,
    "name": "Duhat",
    "scientific": "Syzygium cumini",
    "category": "Fruit",
    "description": "Evergreen tree with shiny opposite leaves and dark purple fruits."
  },
  {
    "id": 42,
    "name": "Aratiles",
    "scientific": "Muntingia calabura",
    "category": "Fruit",
    "description": "Small tree with hairy toothed leaves and tiny red berries."
  },
  {
    "id": 43,
    "name": "Sampalok (Tamarind)",
    "scientific": "Tamarindus indica",
    "category": "Tree",
    "description": "Tree with numerous small leaflets and curved brown pods."
  },
  {
    "id": 44,
    "name": "Kamias",
    "scientific": "Averrhoa bilimbi",
    "category": "Fruit",
    "description": "Tree with compound leaves and elongated acidic fruits."
  },
  {
    "id": 45,
    "name": "Balimbing (Starfruit)",
    "scientific": "Averrhoa carambola",
    "category": "Fruit",
    "description": "Tree with compound leaves and ridged star-shaped fruits."
  },
  {
    "id": 46,
    "name": "Bignay",
    "scientific": "Antidesma bunius",
    "category": "Fruit",
    "description": "Tree bearing clusters of small fruits that darken as they ripen."
  },
  {
    "id": 47,
    "name": "Pili",
    "scientific": "Canarium ovatum",
    "category": "Tree",
    "description": "Tropical tree with compound leaves and elongated nuts."
  },
  {
    "id": 48,
    "name": "Niyog (Coconut)",
    "scientific": "Cocos nucifera",
    "category": "Tree",
    "description": "Tall palm with pinnate fronds and large fibrous fruits."
  },
  {
    "id": 49,
    "name": "Cacao",
    "scientific": "Theobroma cacao",
    "category": "Tree",
    "description": "Small tropical tree with large leaves and pods borne on woody stems."
  },
  {
    "id": 50,
    "name": "Kape (Coffee)",
    "scientific": "Coffea canephora",
    "category": "Tree",
    "description": "Evergreen shrub with glossy opposite leaves and berry-like fruits."
  },
  {
    "id": 51,
    "name": "Pandan",
    "scientific": "Pandanus amaryllifolius",
    "category": "Herb",
    "description": "Fragrant plant with long strap-shaped leaves."
  },
  {
    "id": 52,
    "name": "Pinya (Pineapple)",
    "scientific": "Ananas comosus",
    "category": "Fruit",
    "description": "Rosette-forming herb with stiff leaves and a compound fruit."
  },
  {
    "id": 53,
    "name": "Sayote",
    "scientific": "Sechium edule",
    "category": "Vegetable",
    "description": "Climbing vine with broad lobed leaves and green fruits."
  },
  {
    "id": 54,
    "name": "Patola",
    "scientific": "Luffa acutangula",
    "category": "Vegetable",
    "description": "Climbing vine with tendrils and elongated ridged fruits."
  },
  {
    "id": 55,
    "name": "Upo",
    "scientific": "Lagenaria siceraria",
    "category": "Vegetable",
    "description": "Climbing vine with broad leaves and bottle-shaped fruits."
  },
  {
    "id": 56,
    "name": "Kalabasa",
    "scientific": "Cucurbita moschata",
    "category": "Vegetable",
    "description": "Trailing vine with large leaves and thick-skinned fruits."
  },
  {
    "id": 57,
    "name": "Pipino (Cucumber)",
    "scientific": "Cucumis sativus",
    "category": "Vegetable",
    "description": "Climbing or trailing plant with rough leaves and elongated fruits."
  },
  {
    "id": 58,
    "name": "Okra",
    "scientific": "Abelmoschus esculentus",
    "category": "Vegetable",
    "description": "Upright herb with lobed leaves and long green pods."
  },
  {
    "id": 59,
    "name": "Talong (Eggplant)",
    "scientific": "Solanum melongena",
    "category": "Vegetable",
    "description": "Branched herb with broad leaves and variable-colored fruits."
  },
  {
    "id": 60,
    "name": "Kamatis (Tomato)",
    "scientific": "Solanum lycopersicum",
    "category": "Vegetable",
    "description": "Herb with divided leaves and fleshy fruits."
  },
  {
    "id": 61,
    "name": "Sabila (Aloe vera)",
    "scientific": "Aloe vera",
    "category": "Other",
    "description": "Succulent plant with thick pointed leaves containing clear gel."
  },
  {
    "id": 62,
    "name": "Takip-kohol (Gotu kola)",
    "scientific": "Centella asiatica",
    "category": "Herb",
    "description": "Creeping herb with rounded kidney-shaped leaves."
  },
  {
    "id": 63,
    "name": "Makahiya",
    "scientific": "Mimosa pudica",
    "category": "Other",
    "description": "Low-growing plant whose compound leaves fold when disturbed."
  },
  {
    "id": 64,
    "name": "Tawa-tawa",
    "scientific": "Euphorbia hirta",
    "category": "Other",
    "description": "Small hairy herb with opposite leaves and tiny flower clusters."
  },
  {
    "id": 65,
    "name": "Hagonoy",
    "scientific": "Chromolaena odorata",
    "category": "Other",
    "description": "Branched shrub with opposite toothed leaves and pale flower clusters."
  },
  {
    "id": 66,
    "name": "Kulitis",
    "scientific": "Amaranthus viridis",
    "category": "Vegetable",
    "description": "Upright herb with green leaves and slender flower spikes."
  },
  {
    "id": 67,
    "name": "Purslane",
    "scientific": "Portulaca oleracea",
    "category": "Herb",
    "description": "Low-growing succulent herb with smooth fleshy leaves."
  },
  {
    "id": 68,
    "name": "Sampa-sampalukan",
    "scientific": "Phyllanthus amarus",
    "category": "Other",
    "description": "Small herb with tiny fruits beneath leafy branchlets."
  },
  {
    "id": 69,
    "name": "Damong maria",
    "scientific": "Artemisia vulgaris",
    "category": "Herb",
    "description": "Aromatic herb with deeply divided leaves and pale undersides."
  },
  {
    "id": 70,
    "name": "Balbas-pusa",
    "scientific": "Orthosiphon aristatus",
    "category": "Herb",
    "description": "Herb with elongated flower spikes and conspicuous long stamens."
  },
  {
    "id": 71,
    "name": "Gumamela",
    "scientific": "Hibiscus rosa-sinensis",
    "category": "Ornamental",
    "description": "Shrub with glossy toothed leaves and large showy flowers."
  },
  {
    "id": 72,
    "name": "Santan",
    "scientific": "Ixora coccinea",
    "category": "Ornamental",
    "description": "Evergreen shrub with clustered tubular flowers."
  },
  {
    "id": 73,
    "name": "Sampaguita",
    "scientific": "Jasminum sambac",
    "category": "Ornamental",
    "description": "Shrub with opposite leaves and fragrant white flowers."
  },
  {
    "id": 74,
    "name": "Ilang-ilang",
    "scientific": "Cananga odorata",
    "category": "Tree",
    "description": "Tree with drooping fragrant yellow-green flowers."
  },
  {
    "id": 75,
    "name": "Rosal (Gardenia)",
    "scientific": "Gardenia jasminoides",
    "category": "Ornamental",
    "description": "Shrub with glossy leaves and fragrant white flowers."
  },
  {
    "id": 76,
    "name": "Bougainvillea",
    "scientific": "Bougainvillea spectabilis",
    "category": "Ornamental",
    "description": "Woody climber with thorny stems and colorful bracts."
  },
  {
    "id": 77,
    "name": "Kalachuchi",
    "scientific": "Plumeria rubra",
    "category": "Ornamental",
    "description": "Small tree with thick branches and fragrant flowers; sap may irritate skin."
  },
  {
    "id": 78,
    "name": "Marigold",
    "scientific": "Tagetes erecta",
    "category": "Ornamental",
    "description": "Herb with divided leaves and rounded yellow or orange flowers."
  },
  {
    "id": 79,
    "name": "Sunflower",
    "scientific": "Helianthus annuus",
    "category": "Ornamental",
    "description": "Tall herb with rough leaves and large yellow flower heads."
  },
  {
    "id": 80,
    "name": "Tsitsirika (Periwinkle)",
    "scientific": "Catharanthus roseus",
    "category": "Ornamental",
    "description": "Herb with glossy opposite leaves and five-petaled flowers; not for self-medication."
  },
  {
    "id": 81,
    "name": "Banaba",
    "scientific": "Lagerstroemia speciosa",
    "category": "Tree",
    "description": "Tree with broad leaves and large pink or purple flower clusters."
  },
  {
    "id": 82,
    "name": "Dita",
    "scientific": "Alstonia scholaris",
    "category": "Tree",
    "description": "Evergreen tree with whorled leaves and milky sap."
  },
  {
    "id": 83,
    "name": "Narra",
    "scientific": "Pterocarpus indicus",
    "category": "Tree",
    "description": "Large tree with compound leaves and rounded winged fruits."
  },
  {
    "id": 84,
    "name": "Ipil-ipil",
    "scientific": "Leucaena leucocephala",
    "category": "Tree",
    "description": "Small tree with finely divided leaves and flattened pods."
  },
  {
    "id": 85,
    "name": "Kakawate",
    "scientific": "Gliricidia sepium",
    "category": "Tree",
    "description": "Tree with pinnate leaves and pinkish pea-shaped flowers."
  },
  {
    "id": 86,
    "name": "Neem",
    "scientific": "Azadirachta indica",
    "category": "Tree",
    "description": "Tree with compound leaves composed of toothed leaflets."
  },
  {
    "id": 87,
    "name": "Akasya (Rain tree)",
    "scientific": "Samanea saman",
    "category": "Tree",
    "description": "Large spreading tree with bipinnate leaves and broad canopy."
  },
  {
    "id": 88,
    "name": "Talisay",
    "scientific": "Terminalia catappa",
    "category": "Tree",
    "description": "Tropical tree with broad leaves arranged near branch tips."
  },
  {
    "id": 89,
    "name": "Bakawang lalaki",
    "scientific": "Rhizophora apiculata",
    "category": "Tree",
    "description": "Coastal mangrove tree with glossy leaves and supporting roots."
  },
  {
    "id": 90,
    "name": "Alagaw",
    "scientific": "Premna odorata",
    "category": "Tree",
    "description": "Aromatic woody plant with broad opposite leaves."
  },
  {
    "id": 91,
    "name": "Paminta (Black pepper)",
    "scientific": "Piper nigrum",
    "category": "Spice",
    "description": "Climbing plant with oval leaves and spikes of pepper fruits."
  },
  {
    "id": 92,
    "name": "Ikmo (Betel)",
    "scientific": "Piper betle",
    "category": "Herb",
    "description": "Climbing plant with glossy heart-shaped leaves."
  },
  {
    "id": 93,
    "name": "Atsuete (Annatto)",
    "scientific": "Bixa orellana",
    "category": "Spice",
    "description": "Shrub with heart-shaped leaves and spiny reddish fruit capsules."
  },
  {
    "id": 94,
    "name": "True cinnamon",
    "scientific": "Cinnamomum verum",
    "category": "Spice",
    "description": "Evergreen tree with aromatic bark and prominent leaf veins."
  },
  {
    "id": 95,
    "name": "Clove",
    "scientific": "Syzygium aromaticum",
    "category": "Spice",
    "description": "Evergreen tree cultivated for aromatic unopened flower buds."
  },
  {
    "id": 96,
    "name": "Nutmeg",
    "scientific": "Myristica fragrans",
    "category": "Spice",
    "description": "Tropical tree with aromatic seeds enclosed in fleshy fruits."
  },
  {
    "id": 97,
    "name": "Cardamom",
    "scientific": "Elettaria cardamomum",
    "category": "Spice",
    "description": "Rhizomatous herb with long leaves and aromatic seed capsules."
  },
  {
    "id": 98,
    "name": "Vanilla",
    "scientific": "Vanilla planifolia",
    "category": "Spice",
    "description": "Climbing orchid with fleshy leaves and elongated seed pods."
  },
  {
    "id": 99,
    "name": "Linga (Sesame)",
    "scientific": "Sesamum indicum",
    "category": "Spice",
    "description": "Upright herb with tubular flowers and seed-bearing capsules."
  },
  {
    "id": 100,
    "name": "Sibuyas (Onion)",
    "scientific": "Allium cepa",
    "category": "Vegetable",
    "description": "Bulb-forming herb with hollow cylindrical leaves."
  }
];
