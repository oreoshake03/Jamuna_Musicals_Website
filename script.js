/* Product data: genuine Jamuna catalogue photographs; confirm prices, inventory and technical specifications with the shop. */
const items = [
  {
    "id": "fold",
    "name": "Jamuna Harmonium",
    "type": "Harmonium",
    "description": "A compact wooden harmonium for accompanying vocals, practising melodies and devotional music. Its portable-style cabinet is useful when moving between practice spaces.",
    "image": "assets/portable-harmonium.webp",
    "direct": false,
    "brand": "Jamuna",
    "kind": "Harmonium",
    "finish": "Portable-style wooden cabinet",
    "details": "A harmonium is played by pressing keys while operating the bellows with the other hand. This portable-style Jamuna instrument is a good starting point when considering an instrument for singing lessons, bhajans or riyaaz. Test the key action, airflow and sustain in person; the precise reed layout and coupler configuration depend on the selected model.",
    "images": [
      "assets/portable-harmonium.webp"
    ],
    "tags": "harmonium reed organ classical kirtan bhajan",
    "suitable": "Vocal practice, bhajans and music lessons",
    "catalogSource": "https://jamunamusic.com/harmonium/",
    "photoNote": "Shop photograph; model configuration may vary.",
    "representative": true
  },
  {
    "id": "yamaha",
    "name": "Yamaha FS400 Acoustic Guitar",
    "type": "Guitar",
    "description": "A concert-body acoustic guitar in smoky black. Its smaller body is a practical option for seated practice, fingerpicking and everyday chord playing.",
    "image": "assets/yamaha-fs400.webp",
    "url": "https://jamunamusic.com/product/yamaha-fs400-smoky-black-acoustic-guitar/",
    "direct": true,
    "brand": "Yamaha",
    "kind": "Acoustic guitar",
    "finish": "Concert body · Smoky black",
    "details": "The FS400 combines a concert body and a 634 mm scale length without onboard electronics. Its relatively compact shape is worth trying if a larger dreadnought feels awkward. It is suited to unamplified playing, songwriting and practice. A tuner, picks and a protective bag are sensible accessories to consider.",
    "images": [
      "assets/yamaha-fs400.webp",
      "assets/yamaha-fs400-back.webp"
    ],
    "tags": "fs400 acoustic western strings guitar",
    "specs": {
      "Body shape": "Concert",
      "Scale length": "634 mm (25 in)",
      "Electronics": "None"
    },
    "specSource": "https://in.yamaha.com/en/musical-instruments/guitars-basses-amps/products/acoustic-guitars/f-fx/specs.html",
    "specSourceLabel": "Yamaha specifications",
    "suitable": "Fingerpicking, songwriting and everyday practice",
    "catalogSource": "https://jamunamusic.com/guitars/",
    "photoNote": ""
  },
  {
    "id": "tabla",
    "name": "Jamuna Tabla Set",
    "type": "Percussion",
    "description": "A pair of hand drums for Indian classical, devotional and light music, with distinct treble and bass voices.",
    "image": "assets/tabla-set.webp",
    "direct": false,
    "brand": "Jamuna",
    "kind": "Tabla set",
    "finish": "Two hand drums",
    "details": "The tabla pair consists of a higher-pitched dayan and a bass bayan. Together they allow a player to articulate bols, rhythmic patterns and changes in bass pitch. The correct dayan pitch, head size and bayan material are important when choosing a set. Compare the available student and concert models before buying.",
    "images": [
      "assets/tabla-set.webp"
    ],
    "tags": "tabla tabala tablā classical percussion hand drum dayan bayan",
    "suitable": "Classical accompaniment, lessons and devotional music",
    "catalogSource": "https://jamunamusic.com/tabla/",
    "photoNote": "Shop photograph; model configuration may vary.",
    "representative": true
  },
  {
    "id": "i510",
    "name": "Yamaha PSR-I510",
    "type": "Keyboard",
    "description": "A touch-sensitive 61-key keyboard with Indian instrument sounds and tabla–tanpura practice patterns, designed for Indian music and general keyboard playing.",
    "image": "assets/yamaha-psr-i510.webp",
    "direct": true,
    "brand": "Yamaha",
    "kind": "Portable keyboard",
    "finish": "PSR-I510",
    "details": "The PSR-I510 includes 887 voices and 382 accompaniment styles, including Indian sounds and rhythms. The built-in tabla and tanpura patterns make it useful for vocal and melodic practice as well as playing songs. Touch response lets the player vary dynamics, while the style section supports ensemble-style accompaniment.",
    "images": [
      "assets/yamaha-psr-i510.webp"
    ],
    "tags": "piano electronic keyboard psr i510 keys indian",
    "url": "https://jamunamusic.com/product/yamaha-psr-i510-61-key-portable-keyboard-with-lcd-display/",
    "specs": {
      "Keys": "61, touch responsive",
      "Polyphony": "64 notes",
      "Preset voices": "887 (40 Indian voices)",
      "Styles": "382 (60 Indian styles)"
    },
    "specSource": "https://in.yamaha.com/en/musical-instruments/keyboards/products/region-specific-keyboards/psr-i510/specs.html",
    "specSourceLabel": "Yamaha specifications",
    "suitable": "Indian music, vocal practice and keyboard performance",
    "catalogSource": "https://jamunamusic.com/",
    "photoNote": ""
  },
  {
    "id": "blue",
    "name": "Jamuna Blue Harmonium",
    "type": "Harmonium",
    "description": "A blue-finish harmonium for melodic accompaniment and regular practice. Compare reed configurations and cabinet styles before selecting your instrument.",
    "image": "assets/blue-harmonium.webp",
    "direct": false,
    "brand": "Jamuna",
    "kind": "Harmonium",
    "finish": "Blue cabinet finish",
    "details": "This blue-cabinet Jamuna harmonium illustrates one of the finishes available in the shop’s traditional instrument range. Harmoniums are often used for singing practice, kirtan and teaching. Ask for a demonstration of the actual instrument and compare its bellows response, reed tone and tuning against other models.",
    "images": [
      "assets/blue-harmonium.webp"
    ],
    "tags": "harmonium reed organ classical kirtan bhajan blue",
    "suitable": "Vocal accompaniment and regular practice",
    "catalogSource": "https://jamunamusic.com/harmonium/",
    "photoNote": "Shop photograph; model configuration may vary.",
    "representative": true
  },
  {
    "id": "f310",
    "name": "Yamaha F310 Acoustic Guitar",
    "type": "Guitar",
    "description": "A full-size Western-body acoustic guitar with a spruce top and tobacco sunburst finish, suitable for learning chords and strumming.",
    "image": "assets/yamaha-f310.webp",
    "direct": true,
    "brand": "Yamaha",
    "kind": "Acoustic guitar",
    "finish": "Tobacco brown sunburst",
    "details": "The F310 has a Western-style body, spruce top and 634 mm scale. Its traditional acoustic construction requires no amplifier. The larger body is useful for chord accompaniment, while its scale and neck feel should be tested by new players. Consider a strap, tuner and case as part of the purchase.",
    "images": [
      "assets/yamaha-f310.webp"
    ],
    "tags": "f310 acoustic guitar western strings",
    "url": "https://jamunamusic.com/product/yamaha-f310-tbs-tobacco-brown-sunburst-acoustic-guitar/",
    "specs": {
      "Body shape": "Dreadnought / Western",
      "Scale length": "634 mm (25 in)",
      "Top material": "Spruce",
      "Electronics": "None"
    },
    "specSource": "https://in.yamaha.com/en/musical-instruments/guitars-basses-amps/products/acoustic-guitars/f-fx/specs.html",
    "specSourceLabel": "Yamaha specifications",
    "suitable": "Beginners, chord practice and acoustic accompaniment",
    "catalogSource": "https://jamunamusic.com/guitars/",
    "photoNote": ""
  },
  {
    "id": "e483",
    "name": "Yamaha PSR-E483",
    "type": "Keyboard",
    "description": "A 61-key touch-responsive keyboard with hundreds of voices and backing styles for practice, recording and live playing.",
    "image": "assets/yamaha-psr-e483.webp",
    "direct": false,
    "brand": "Yamaha",
    "kind": "Portable keyboard",
    "finish": "PSR-E483",
    "details": "The PSR-E483 offers 860 voices, 345 accompaniment styles and 64-note polyphony. It is intended for players who want to explore more than basic piano sounds, create arrangements and experiment with recording and performance controls. Compare it with the Indian-specific PSR-I series if regional sounds are a priority.",
    "images": [
      "assets/yamaha-psr-e483.webp"
    ],
    "tags": "piano electronic keyboard psr e483 keys",
    "specs": {
      "Keys": "61, touch responsive",
      "Polyphony": "64 notes",
      "Preset voices": "860",
      "Styles": "345"
    },
    "specSource": "https://in.yamaha.com/en/musical-instruments/keyboards/products/portable-keyboards/psr-e483/specs.html",
    "specSourceLabel": "Yamaha specifications",
    "suitable": "Arranging, practice and creative performance",
    "catalogSource": "https://jamunamusic.com/",
    "photoNote": ""
  },
  {
    "id": "dholak",
    "name": "Jamuna Dholak",
    "type": "Percussion",
    "description": "A two-headed hand drum for folk songs, bhajans and informal performances. The two heads produce contrasting bass and treble strokes.",
    "image": "assets/dholak-lifestyle.webp",
    "direct": false,
    "brand": "Jamuna",
    "kind": "Dholak",
    "finish": "Wooden drum body",
    "details": "The dholak is a versatile percussion instrument that can accompany singing, traditional gatherings and folk ensembles. Unlike tabla, both drumheads are part of one body. Tuning systems, shell sizes and woods vary across the range; choose a comfortable size and check the sound of both heads.",
    "images": [
      "assets/dholak-lifestyle.webp"
    ],
    "tags": "dholak dhol percussion indian classical folk hand drum",
    "suitable": "Folk, devotional music and group singing",
    "catalogSource": "https://jamunamusic.com/dholak/",
    "photoNote": "Shop photograph; model configuration may vary.",
    "representative": true
  },
  {
    "id": "fs80",
    "name": "Yamaha FS80C Acoustic Guitar",
    "type": "Guitar",
    "description": "A natural-finish concert cutaway guitar with a spruce top. The cutaway makes higher frets easier to reach.",
    "image": "assets/yamaha-fs80c.webp",
    "direct": true,
    "brand": "Yamaha",
    "kind": "Acoustic guitar",
    "finish": "Natural finish · Cutaway",
    "details": "The FS80C combines a concert-style acoustic body with a cutaway, 634 mm scale and spruce top. It is intended for unamplified guitar playing. The cutaway is useful when learning melodic lines higher up the fretboard, and the smaller body may appeal to learners who prefer a more compact guitar.",
    "images": [
      "assets/yamaha-fs80c.webp",
      "assets/yamaha-fs80c-alt.webp"
    ],
    "tags": "fs80c acoustic guitar cutaway strings",
    "url": "https://jamunamusic.com/product/yamaha-fs80c-natural-acoustic-guitar/",
    "specs": {
      "Body shape": "Concert cutaway",
      "Scale length": "634 mm (25 in)",
      "Top material": "Spruce",
      "Electronics": "None"
    },
    "specSource": "https://yamahamusicstore.in/musical-instruments/yamaha-fs80c-natural-acoustic-guitar-made-in-india.html",
    "specSourceLabel": "Yamaha specifications",
    "suitable": "Learning, lead melodies and fingerstyle practice",
    "catalogSource": "https://jamunamusic.com/guitars/",
    "photoNote": ""
  },
  {
    "id": "bayan",
    "name": "Jamuna Bayan",
    "type": "Percussion",
    "description": "The bass drum of a tabla pair, used to produce rounded low notes and changes in pitch with hand pressure.",
    "image": "assets/bayan.webp",
    "direct": false,
    "brand": "Jamuna",
    "kind": "Bayan",
    "finish": "Bass-side tabla drum",
    "details": "A bayan provides the low-frequency voice in a tabla set. The size, shell construction and head tension influence the feel of bass strokes. It can be purchased as a replacement or alongside a compatible dayan. Try the response and pitch range with your own playing style before deciding.",
    "images": [
      "assets/bayan.webp"
    ],
    "tags": "tabla tabala classical bass percussion bayan hand drum",
    "suitable": "Tabla players replacing or upgrading a bass drum",
    "catalogSource": "https://jamunamusic.com/tabla/",
    "photoNote": "Shop photograph; model configuration may vary.",
    "representative": true
  },
  {
    "id": "crossroad",
    "name": "Tanglewood Crossroads TC4CE Guitar",
    "type": "Guitar",
    "description": "A whiskey-burst Super Folk cutaway guitar with electro-acoustic capability for playing unplugged or through suitable amplification.",
    "image": "assets/crossroad-tc4ce.webp",
    "direct": true,
    "brand": "Tanglewood",
    "kind": "Semi-acoustic guitar",
    "finish": "Whiskey burst satin",
    "details": "The TC4CE is a Super Folk cutaway model in the Tanglewood Crossroads range. The cutaway provides easier access to higher frets and its electronics offer an amplified option for performances. It is worth comparing its body comfort and amplified sound with a dreadnought before selecting your preferred guitar.",
    "images": [
      "assets/crossroad-tc4ce.webp",
      "assets/crossroad-tc4ce-alt.webp"
    ],
    "tags": "tanglewood crossroads tc4ce semi acoustic guitar strings cutaway",
    "url": "https://jamunamusic.com/product/tanglewood-crossroads-tc4ce-super-folk-cutaway-semi-acoustic-guitar-whiskey-burst-satin-finish/",
    "specs": {
      "Body shape": "Super Folk cutaway",
      "Electronics": "Electro-acoustic"
    },
    "specSource": "https://jamunamusic.com/product/tanglewood-crossroads-tc4ce-super-folk-cutaway-semi-acoustic-guitar-whiskey-burst-satin-finish/",
    "specSourceLabel": "Jamuna product listing",
    "suitable": "Singer-songwriters and small amplified performances",
    "catalogSource": "https://jamunamusic.com/guitars/",
    "photoNote": ""
  },
  {
    "id": "dhol",
    "name": "Traditional Drum",
    "type": "Percussion",
    "description": "A decorated Indian drum for energetic rhythmic accompaniment. Explore the traditional drum range for the size and tuning appropriate to your performances.",
    "image": "assets/dhol.webp",
    "direct": false,
    "brand": "Jamuna",
    "kind": "Traditional percussion",
    "finish": "Indian drum",
    "details": "Traditional Indian drums vary widely in shape, playing technique and intended use. This example shows a decorated wooden-shell percussion instrument from Jamuna’s photography. If you need a Punjabi dhol, dholak or another regional drum, discuss the rhythm style, size and playing technique with the shop.",
    "images": [
      "assets/dhol.webp"
    ],
    "tags": "drum dhol dholak percussion indian traditional",
    "suitable": "Folk ensembles and traditional celebrations",
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "photoNote": "Shop photograph; model configuration may vary.",
    "representative": true
  },
  {
    "id": "standing-39",
    "name": "Jamuna 39-Key Standing Harmonium",
    "type": "Harmonium",
    "brand": "Jamuna",
    "kind": "Standing harmonium",
    "finish": "Beginner model",
    "description": "A 39-key standing harmonium with double bellows and seven stoppers, designed as an entry-level model.",
    "details": "The stationary cabinet and double bellows provide a conventional setup for lessons and home practice. Seven stoppers offer control over the instrument’s available air and sound settings. This model is listed without a coupler, so it is worth considering when a simpler playing setup is preferred.",
    "suitable": "First-time learners and singing lessons",
    "specs": {
      "Keys": "39",
      "Bellows": "Double",
      "Stoppers": "7",
      "Coupler": "None"
    },
    "image": "assets/harmonium-standing.webp",
    "images": [
      "assets/harmonium-standing.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna 39-Key Standing Harmonium Standing harmonium First-time learners and singing lessons",
    "specSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "f280",
    "name": "Yamaha F280 Acoustic Guitar",
    "type": "Guitar",
    "brand": "Yamaha",
    "kind": "Acoustic guitar",
    "finish": "Natural",
    "description": "A natural-finish Yamaha acoustic guitar to consider for first lessons, chord practice and everyday unamplified playing.",
    "details": "The F280 is part of the acoustic range listed by Jamuna. It is a conventional guitar for learning chords, strumming patterns and simple melodies. Compare the neck feel and body size against the F310 and FS80C to decide which is more comfortable.",
    "suitable": "First guitar, lessons and strumming",
    "specs": {
      "Finish": "Natural",
      "Electronics": "None (acoustic)"
    },
    "image": "assets/guitar-brown.webp",
    "images": [
      "assets/guitar-brown.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Yamaha F280 Acoustic Guitar Acoustic guitar First guitar, lessons and strumming",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "casio-sa80",
    "name": "Casio SA-80 Mini Keyboard",
    "type": "Keyboard",
    "brand": "Casio",
    "kind": "Mini keyboard",
    "finish": "44-key model",
    "description": "A 44-key mini keyboard with 100 tones, intended as a compact introduction to playing melodies and exploring sounds.",
    "details": "The SA-80 is a small keyboard aimed at introductory playing rather than full-size keyboard technique. Its 44 keys are useful for simple melodies and basic musical exploration. Compare its key size with a 61-key instrument if lessons will eventually require standard-size keys.",
    "suitable": "Children and early music exploration",
    "specs": {
      "Keys": "44",
      "Tones": "100"
    },
    "image": "assets/keyboard-mini-white.webp",
    "images": [
      "assets/keyboard-mini-white.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Casio SA-80 Mini Keyboard Mini keyboard Children and early music exploration",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "tabla-student",
    "name": "Jamuna Student Tabla Set",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Tabla set",
    "finish": "Steel duggi",
    "description": "A student-model tabla pair with a steel bass drum, intended for regular lessons and practice.",
    "details": "This set is listed specifically for learners. The steel duggi is the bass-side drum, while the dayan provides the tuned treble voice. Choose the dayan pitch with a teacher and confirm which cushions, hammer and covers are included.",
    "suitable": "Beginners, music schools and regular tabla practice",
    "specs": {
      "Bass drum shell": "Steel",
      "Use": "Student practice"
    },
    "image": "assets/tabla-pair.webp",
    "images": [
      "assets/tabla-pair.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/tabla/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Student Tabla Set Tabla set Beginners, music schools and regular tabla practice",
    "specSource": "https://jamunamusic.com/tabla/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "standing-standard",
    "name": "Jamuna Standard Standing Harmonium",
    "type": "Harmonium",
    "brand": "Jamuna",
    "kind": "Standing harmonium",
    "finish": "2-line Baithi Kangi reeds",
    "description": "A 3.5-octave standing harmonium with two reed lines and nine stoppers for traditional vocal accompaniment.",
    "details": "The standard standing model offers a 3.5-octave playing range and two lines of Baithi Kangi reeds. It is an option for players who prefer a fixed cabinet for regular practice rather than a folding model. Try the reed blend and bellows feel when visiting the shop.",
    "suitable": "Regular riyaaz and vocal accompaniment",
    "specs": {
      "Range": "3.5 octaves",
      "Reed lines": "2",
      "Reed type": "Baithi Kangi",
      "Stoppers": "9"
    },
    "image": "assets/harmonium-black.webp",
    "images": [
      "assets/harmonium-black.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Standard Standing Harmonium Standing harmonium Regular riyaaz and vocal accompaniment",
    "specSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "f370",
    "name": "Yamaha F370 Acoustic Guitar",
    "type": "Guitar",
    "brand": "Yamaha",
    "kind": "Acoustic guitar",
    "finish": "Natural",
    "description": "A natural-finish acoustic guitar for players looking to compare Yamaha’s full-size acoustic options.",
    "details": "The F370 appears in Jamuna’s Yamaha acoustic guitar range. Try it alongside the F280 and F310 to assess the neck, body comfort and unamplified tone. Its acoustic format is useful for practice and accompanying singing without additional amplification.",
    "suitable": "Acoustic playing and vocal accompaniment",
    "specs": {
      "Finish": "Natural",
      "Instrument format": "Acoustic"
    },
    "image": "assets/guitar-brown.webp",
    "images": [
      "assets/guitar-brown.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Yamaha F370 Acoustic Guitar Acoustic guitar Acoustic playing and vocal accompaniment",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "casio-sa81",
    "name": "Casio SA-81 Mini Keyboard",
    "type": "Keyboard",
    "brand": "Casio",
    "kind": "Mini keyboard",
    "finish": "44-key model",
    "description": "A compact 44-key mini keyboard with 100 tones, suitable for early musical exploration and simple songs.",
    "details": "The SA-81 is another mini keyboard in Jamuna’s Casiotone range. It is an option for a young learner or for casual melody practice where space is limited. Check the physical key size and compare it with the SA-80 and standard-size keyboards before buying.",
    "suitable": "Young learners and compact home practice",
    "specs": {
      "Keys": "44",
      "Tones": "100"
    },
    "image": "assets/keyboard-mini-green.webp",
    "images": [
      "assets/keyboard-mini-green.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Casio SA-81 Mini Keyboard Mini keyboard Young learners and compact home practice",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "tabla-minakari",
    "name": "Jamuna Minakari Brass Tabla Set",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Tabla set",
    "finish": "2 kg brass duggi",
    "description": "A decorated professional tabla pair with Minakari work and a two-kilogram brass bass drum.",
    "details": "The set combines a tuned dayan with a brass duggi decorated in Minakari style. Jamuna lists multiple scales for this professional pair. Select the treble pitch to match your repertoire and assess the bass response before purchase.",
    "suitable": "Classical accompaniment and experienced tabla players",
    "specs": {
      "Bass drum shell": "Brass",
      "Bass drum weight": "2 kg",
      "Decoration": "Minakari"
    },
    "image": "assets/tabla-pair.webp",
    "images": [
      "assets/tabla-pair.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/tabla/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Minakari Brass Tabla Set Tabla set Classical accompaniment and experienced tabla players",
    "specSource": "https://jamunamusic.com/tabla/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "gold-blue",
    "name": "Jamuna Gold Series Blue Standing Harmonium",
    "type": "Harmonium",
    "brand": "Jamuna",
    "kind": "Standing harmonium",
    "finish": "Gold Series · Blue Special",
    "description": "A blue Gold Series standing harmonium with three reed sets, intended for players seeking a more developed reed configuration.",
    "details": "Three reed sets provide a different playing configuration from simpler two-line instruments. This standing Gold Series model is listed in the Blue Special finish. It is worth comparing its register balance and sustained notes with the standard standing harmonium, especially for accompanying a singer.",
    "suitable": "Experienced singers and harmonium players",
    "specs": {
      "Reed sets": "3",
      "Series": "Gold",
      "Cabinet": "Standing"
    },
    "image": "assets/harmonium-blue-angle.webp",
    "images": [
      "assets/harmonium-blue-angle.webp"
    ],
    "direct": true,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Gold Series Blue Standing Harmonium Standing harmonium Experienced singers and harmonium players",
    "specSource": "https://jamunamusic.com/product/gold-series-standing-harmonium-3-set-blue-special/",
    "specSourceLabel": "Jamuna product listing",
    "url": "https://jamunamusic.com/product/gold-series-standing-harmonium-3-set-blue-special/"
  },
  {
    "id": "fg800",
    "name": "Yamaha FG800 Acoustic Guitar",
    "type": "Guitar",
    "brand": "Yamaha",
    "kind": "Acoustic guitar",
    "finish": "Natural",
    "description": "A six-string acoustic guitar listed in a natural finish, worth exploring when choosing a step-up acoustic instrument.",
    "details": "The FG800 is another option in Jamuna’s Yamaha acoustic range. Compare its response to strumming and fingerpicked notes with the F-series models. A player moving on from a first guitar may want to assess differences in dynamic response and playing comfort in person.",
    "suitable": "Acoustic accompaniment and advancing learners",
    "specs": {
      "Strings": "6",
      "Finish": "Natural"
    },
    "image": "assets/guitar-brown.webp",
    "images": [
      "assets/guitar-brown.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Yamaha FG800 Acoustic Guitar Acoustic guitar Acoustic accompaniment and advancing learners",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "casio-cts200",
    "name": "Casio CT-S200BK Portable Keyboard",
    "type": "Keyboard",
    "brand": "Casio",
    "kind": "Portable keyboard",
    "finish": "Black · 61 keys",
    "description": "A 61-key Casiotone keyboard in black for players seeking a portable instrument for home lessons and practice.",
    "details": "The CT-S200BK is part of the compact Casiotone family. Its 61-key layout provides more range for learning melodies and basic two-handed parts than a mini keyboard. Compare it with other CT-S models, particularly if touch response or advanced accompaniment controls matter.",
    "suitable": "Beginners and portable lessons",
    "specs": {
      "Keys": "61",
      "Finish": "Black"
    },
    "image": "assets/keyboard-slim.webp",
    "images": [
      "assets/keyboard-slim.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Casio CT-S200BK Portable Keyboard Portable keyboard Beginners and portable lessons",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "tabla-dayan",
    "name": "Jamuna Shisham Wood Dayan",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Dayan",
    "finish": "Shisham wood",
    "description": "A wooden treble-side tabla drum, listed with a Shisham shell and finished exterior.",
    "details": "The dayan plays the higher-pitched strokes in a tabla pair. It can be purchased separately if a player needs a different tuning or wishes to replace a worn drum. Ask about the head diameter and available pitch, especially when pairing it with an existing bayan.",
    "suitable": "Tabla players selecting a treble drum",
    "specs": {
      "Shell": "Shisham wood",
      "Drum side": "Treble (dayan)"
    },
    "image": "assets/tabla-pair.webp",
    "images": [
      "assets/tabla-pair.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/tabla/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Shisham Wood Dayan Dayan Tabla players selecting a treble drum",
    "specSource": "https://jamunamusic.com/tabla/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "folding-kh",
    "name": "Jamuna 2-Line KH Folding Harmonium",
    "type": "Harmonium",
    "brand": "Jamuna",
    "kind": "Folding harmonium",
    "finish": "Custom Khadi Kangi reeds",
    "description": "A portable folding harmonium with two vertical reed lines, listed in a soft-tone configuration without stoppers.",
    "details": "The folding cabinet is intended for transport between practice and performance locations. Jamuna lists two lines of custom Khadi Kangi vertical reeds in this version, without stoppers. Consider this model if ease of carrying matters, and compare the reed response with standing alternatives.",
    "suitable": "Travel, devotional music and portable practice",
    "specs": {
      "Reed lines": "2",
      "Reed type": "Khadi Kangi vertical",
      "Stoppers": "None",
      "Cabinet": "Folding"
    },
    "image": "assets/harmonium-dark.webp",
    "images": [
      "assets/harmonium-dark.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna 2-Line KH Folding Harmonium Folding harmonium Travel, devotional music and portable practice",
    "specSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "fsx80c",
    "name": "Yamaha FSX80C Electro-Acoustic Guitar",
    "type": "Guitar",
    "brand": "Yamaha",
    "kind": "Electro-acoustic guitar",
    "finish": "Black",
    "description": "A black cutaway electro-acoustic guitar for players who want an unplugged practice instrument with an amplified performance option.",
    "details": "The FSX80C combines a cutaway acoustic form with electro-acoustic capability. It is worth comparing with the unplugged FS80C if you anticipate using an amplifier, PA or recording setup. Ask the shop to demonstrate both acoustic and plugged-in operation.",
    "suitable": "Small performances and amplified practice",
    "specs": {
      "Finish": "Black",
      "Electronics": "Electro-acoustic"
    },
    "image": "assets/guitar-black.webp",
    "images": [
      "assets/guitar-black.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Yamaha FSX80C Electro-Acoustic Guitar Electro-acoustic guitar Small performances and amplified practice",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "casio-ctx700",
    "name": "Casio CT-X700 Portable Keyboard",
    "type": "Keyboard",
    "brand": "Casio",
    "kind": "Portable keyboard",
    "finish": "61-key CT-X model",
    "description": "A 61-key portable CT-X keyboard for players looking beyond a mini keyboard and exploring accompaniment-based playing.",
    "details": "The CT-X700 is one of the portable Casio models listed by Jamuna. The 61-key layout supports melody and chord practice; try its voices, rhythms and controls to determine whether it fits your lessons or performance plans. Compare it with the Indian arranger models if regional sounds are important.",
    "suitable": "Keyboard lessons and song accompaniment",
    "specs": {
      "Keys": "61",
      "Series": "CT-X"
    },
    "image": "assets/keyboard-standard.webp",
    "images": [
      "assets/keyboard-standard.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Casio CT-X700 Portable Keyboard Portable keyboard Keyboard lessons and song accompaniment",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "designer-bayan",
    "name": "Jamuna Designer Brass Bayan",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Bayan",
    "finish": "Designer brass",
    "description": "A handcrafted brass bass tabla drum, listed at approximately 3–3.5 kg with rope tuning.",
    "details": "This designer bayan uses a brass shell and rope (baddi) tensioning. The heavier shell is a consideration for experienced players seeking a substantial bass drum, but portability and tuning preferences should also guide the choice. It is sold as a bass drum, not a complete tabla set.",
    "suitable": "Concert tabla players and bass drum upgrades",
    "specs": {
      "Shell": "Brass",
      "Weight": "3–3.5 kg",
      "Tuning": "Rope (baddi)"
    },
    "image": "assets/brass-bayan.webp",
    "images": [
      "assets/brass-bayan.webp"
    ],
    "direct": true,
    "catalogSource": "https://jamunamusic.com/tabla/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Designer Brass Bayan Bayan Concert tabla players and bass drum upgrades",
    "specSource": "https://jamunamusic.com/product/designer-brass-bayan-premium-quality-tabla-dagga/",
    "specSourceLabel": "Jamuna product listing",
    "url": "https://jamunamusic.com/product/designer-brass-bayan-premium-quality-tabla-dagga/"
  },
  {
    "id": "scale-palitana",
    "name": "Jamuna Palitana Scale Changer Harmonium",
    "type": "Harmonium",
    "brand": "Jamuna",
    "kind": "Scale changer harmonium",
    "finish": "3-line Palitana · 9 scale changes",
    "description": "A three-line Palitana reed harmonium with a nine-position scale-changing mechanism and a soft-tone configuration.",
    "details": "The scale changer lets the player shift the relationship between the keyboard fingering and sounding pitch. This can be useful when accompanying vocalists in different keys. Jamuna lists this version with three lines of Palitana reeds. Try the mechanism and compare its sound with fixed-scale instruments.",
    "suitable": "Vocal accompaniment in changing keys",
    "specs": {
      "Reed lines": "3",
      "Reed type": "Palitana",
      "Scale changes": "9"
    },
    "image": "assets/harmonium-dark.webp",
    "images": [
      "assets/harmonium-dark.webp"
    ],
    "direct": true,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Palitana Scale Changer Harmonium Scale changer harmonium Vocal accompaniment in changing keys",
    "specSource": "https://jamunamusic.com/product/scale-changer-harmonium-3-line-palitana-reeds-9-scale-change-soft-tone-premium-quality/",
    "specSourceLabel": "Jamuna product listing",
    "url": "https://jamunamusic.com/product/scale-changer-harmonium-3-line-palitana-reeds-9-scale-change-soft-tone-premium-quality/"
  },
  {
    "id": "tc2",
    "name": "Tanglewood Crossroads TC2 Travel Guitar",
    "type": "Guitar",
    "brand": "Tanglewood",
    "kind": "Acoustic guitar",
    "finish": "Whiskey burst satin",
    "description": "A travel-format acoustic guitar in whiskey burst satin, designed around a smaller instrument format.",
    "details": "The TC2 is the travel-size option in the Crossroads range. Consider it if carrying a larger instrument is inconvenient or if you prefer a compact guitar. Compare its body comfort and unamplified output with a standard dreadnought.",
    "suitable": "Travel, compact practice and songwriting",
    "specs": {
      "Body format": "Travel",
      "Finish": "Whiskey burst satin"
    },
    "image": "assets/guitar-brown.webp",
    "images": [
      "assets/guitar-brown.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Tanglewood Crossroads TC2 Travel Guitar Acoustic guitar Travel, compact practice and songwriting",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "casio-ctx870",
    "name": "Casio CT-X870IN Indian Arranger",
    "type": "Keyboard",
    "brand": "Casio",
    "kind": "Indian arranger keyboard",
    "finish": "61 touch-responsive keys",
    "description": "A 61-key Indian arranger with 600 tones, 195 rhythms and a pitch-bend wheel for expressive playing.",
    "details": "The CT-X870IN is designed with Indian music in mind. Its touch response, pitch-bend control, 48-note polyphony and range of accompaniment rhythms make it a useful option for learners and performers. Compare the localized sounds with Yamaha’s PSR-I series to find the instrument that suits your repertoire.",
    "suitable": "Indian music, accompaniment and performance",
    "specs": {
      "Keys": "61, touch responsive",
      "Tones": "600",
      "Rhythms": "195",
      "Polyphony": "48 notes",
      "Controller": "Pitch-bend wheel"
    },
    "image": "assets/keyboard-arranger.webp",
    "images": [
      "assets/keyboard-arranger.webp"
    ],
    "direct": true,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Casio CT-X870IN Indian Arranger Indian arranger keyboard Indian music, accompaniment and performance",
    "specSource": "https://jamunamusic.com/product/casiotone-ct-x870in-61-key-arranger-indian-keyboard/",
    "specSourceLabel": "Jamuna product listing",
    "url": "https://jamunamusic.com/product/casiotone-ct-x870in-61-key-arranger-indian-keyboard/"
  },
  {
    "id": "dholak-18",
    "name": "Jamuna 18 Nut-Bolt Dholak",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Dholak",
    "finish": "Stainless-steel patti",
    "description": "A studio-oriented dholak with eighteen nut-bolts and a stainless-steel strip for head tensioning.",
    "details": "This dholak uses a nut-and-bolt tensioning arrangement rather than traditional rope lacing. The adjustable hardware is useful for players who regularly check their tuning. Try the bass and treble response and compare the 18-bolt version against the 36-bolt model.",
    "suitable": "Folk accompaniment and recording practice",
    "specs": {
      "Nut-bolts": "18",
      "Hardware": "Stainless-steel patti"
    },
    "image": "assets/dholak-lifestyle.webp",
    "images": [
      "assets/dholak-lifestyle.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/dholak/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna 18 Nut-Bolt Dholak Dholak Folk accompaniment and recording practice",
    "specSource": "https://jamunamusic.com/dholak/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "qawwali-gold",
    "name": "Jamuna Gold Series Qawwali Harmonium",
    "type": "Harmonium",
    "brand": "Jamuna",
    "kind": "Performance harmonium",
    "finish": "Gold Series · Qawwali style",
    "description": "A Gold Series harmonium listed for qawwali-style stage playing and professional vocal accompaniment.",
    "details": "The Qawwali-style model is part of Jamuna’s performance-oriented Gold Series. It is worth trying alongside standard and scale-changing harmoniums to assess projection, bellows resistance and playing comfort. Confirm the exact configuration when ordering.",
    "suitable": "Qawwali, stage accompaniment and group singing",
    "specs": {
      "Series": "Gold",
      "Style": "Qawwali"
    },
    "image": "assets/harmonium-black.webp",
    "images": [
      "assets/harmonium-black.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Gold Series Qawwali Harmonium Performance harmonium Qawwali, stage accompaniment and group singing",
    "specSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "tc5",
    "name": "Tanglewood Crossroads TC5 Acoustic Guitar",
    "type": "Guitar",
    "brand": "Tanglewood",
    "kind": "Acoustic guitar",
    "finish": "Whiskey barrel burst satin",
    "description": "A dreadnought acoustic guitar from the Crossroads series, with a whiskey barrel burst satin finish.",
    "details": "The TC5’s dreadnought format is an option for chord-based accompaniment and strumming. Players comparing body shapes may prefer it to the smaller TC2 or Super Folk cutaway TC4CE. The listed version is acoustic rather than electro-acoustic.",
    "suitable": "Strumming and acoustic accompaniment",
    "specs": {
      "Body shape": "Dreadnought",
      "Finish": "Whiskey barrel burst satin"
    },
    "image": "assets/guitar-brown.webp",
    "images": [
      "assets/guitar-brown.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Tanglewood Crossroads TC5 Acoustic Guitar Acoustic guitar Strumming and acoustic accompaniment",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "casio-ctx8000",
    "name": "Casio CT-X8000IN Indian Arranger",
    "type": "Keyboard",
    "brand": "Casio",
    "kind": "Indian arranger keyboard",
    "finish": "61-key CT-X model",
    "description": "A 61-key Indian arranger keyboard for musicians comparing regional sound and accompaniment options.",
    "details": "The CT-X8000IN is listed by Jamuna in its Indian arranger range. Consider it for playing songs and accompanying singers, and audition its Indian voices, styles and controls alongside the CT-X870IN. Confirm the exact sound and connectivity features on the product listing before ordering.",
    "suitable": "Indian music and arranger-style performance",
    "specs": {
      "Keys": "61",
      "Format": "Indian arranger"
    },
    "image": "assets/keyboard-arranger.webp",
    "images": [
      "assets/keyboard-arranger.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Casio CT-X8000IN Indian Arranger Indian arranger keyboard Indian music and arranger-style performance",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "dholak-36",
    "name": "Jamuna 36 Nut-Bolt Dholak",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Dholak",
    "finish": "Concert model",
    "description": "A professional wooden dholak with thirty-six nut-bolts, listed for concert playing.",
    "details": "The 36-bolt design offers a different tensioning arrangement from the 18-bolt model. Players who frequently tune their dholak can compare the adjustment process and evenness of the drumheads. Check the actual shell size and sound before ordering.",
    "suitable": "Stage accompaniment and regular performance",
    "specs": {
      "Nut-bolts": "36",
      "Use": "Concert"
    },
    "image": "assets/dholak-lifestyle.webp",
    "images": [
      "assets/dholak-lifestyle.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/dholak/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna 36 Nut-Bolt Dholak Dholak Stage accompaniment and regular performance",
    "specSource": "https://jamunamusic.com/dholak/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "tlf4ce",
    "name": "Tanglewood Lotus TLF-4CE Guitar",
    "type": "Guitar",
    "brand": "Tanglewood",
    "kind": "Electro-acoustic guitar",
    "finish": "Special Edition · Super Folk",
    "description": "A Super Folk cutaway semi-acoustic guitar from the Lotus series, suitable for comparing compact performance-oriented body styles.",
    "details": "The TLF-4CE is listed as a Super Folk cutaway semi-acoustic model. The cutaway helps when reaching upper frets, while the electro-acoustic format is useful for amplified use. Compare it with the larger dreadnought Lotus models to decide which body fits your playing style.",
    "suitable": "Fingerstyle, melodies and amplified performance",
    "specs": {
      "Body shape": "Super Folk cutaway",
      "Electronics": "Semi-acoustic"
    },
    "image": "assets/guitar-brown-cutaway.webp",
    "images": [
      "assets/guitar-brown-cutaway.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Tanglewood Lotus TLF-4CE Guitar Electro-acoustic guitar Fingerstyle, melodies and amplified performance",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "yamaha-e283",
    "name": "Yamaha PSR-E283 Portable Keyboard",
    "type": "Keyboard",
    "brand": "Yamaha",
    "kind": "Portable keyboard",
    "finish": "61-key PSR-E model",
    "description": "A 61-key portable keyboard with 410 voices, aimed at beginning players exploring different instrument sounds.",
    "details": "The PSR-E283 offers a standard portable-keyboard layout and a broad collection of sounds for introductory practice. It is worth considering for a first keyboard, particularly if lessons involve melodies and simple accompaniment. Compare the playing feel with touch-responsive models if expressive dynamics are a priority.",
    "suitable": "First keyboard, lessons and home practice",
    "specs": {
      "Keys": "61",
      "Preset voices": "410"
    },
    "image": "assets/keyboard-black.webp",
    "images": [
      "assets/keyboard-black.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Yamaha PSR-E283 Portable Keyboard Portable keyboard First keyboard, lessons and home practice",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "dholak-sheesham",
    "name": "Jamuna Sheesham Studio Dholak",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Dholak",
    "finish": "Natural polish",
    "description": "A handmade Sheesham wood dholak with a natural-polish finish and a soft-tone, studio-use listing.",
    "details": "This model is listed with nickel-finished bronze nut-bolts and a natural-polish wooden body. It is aimed at players exploring a studio-oriented dholak. Compare the actual head response and decay with other models, as the best choice depends on the type of accompaniment and recording setup.",
    "suitable": "Studio accompaniment and folk music",
    "specs": {
      "Shell": "Sheesham wood",
      "Finish": "Natural polish",
      "Hardware": "Bronze nickel nut-bolts"
    },
    "image": "assets/dholak-lifestyle.webp",
    "images": [
      "assets/dholak-lifestyle.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/dholak/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Sheesham Studio Dholak Dholak Studio accompaniment and folk music",
    "specSource": "https://jamunamusic.com/dholak/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "squier-sonic",
    "name": "Squier Sonic Stratocaster HSS",
    "type": "Guitar",
    "brand": "Fender / Squier",
    "kind": "Electric guitar",
    "finish": "2-color sunburst",
    "description": "A Stratocaster-style electric guitar with an HSS pickup arrangement and a maple fingerboard, listed in a sunburst finish.",
    "details": "The HSS configuration combines a humbucker and two single-coil pickups, offering different pickup voices for lead and rhythm parts. This is a solid-body electric guitar, so an amplifier or suitable audio interface is normally needed. Compare the pickup settings and neck comfort before choosing.",
    "suitable": "Electric guitar learners and rock or pop playing",
    "specs": {
      "Pickup arrangement": "HSS",
      "Fingerboard": "Maple",
      "Finish": "2-color sunburst"
    },
    "image": "assets/guitar-sunburst-electric.webp",
    "images": [
      "assets/guitar-sunburst-electric.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Squier Sonic Stratocaster HSS Electric guitar Electric guitar learners and rock or pop playing",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "yamaha-e383",
    "name": "Yamaha PSR-E383 Portable Keyboard",
    "type": "Keyboard",
    "brand": "Yamaha",
    "kind": "Portable keyboard",
    "finish": "61-key PSR-E model",
    "description": "A 61-key portable keyboard with 650 voices, for learners who want to explore a broad range of sounds.",
    "details": "The PSR-E383 is part of the Yamaha PSR-E range listed at Jamuna. Its voice selection gives players room to experiment with different sounds as their skills grow. Try it alongside the E283 and E483 to compare the controls and available performance functions.",
    "suitable": "Developing keyboard players and varied practice",
    "specs": {
      "Keys": "61",
      "Preset voices": "650"
    },
    "image": "assets/keyboard-standard.webp",
    "images": [
      "assets/keyboard-standard.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Yamaha PSR-E383 Portable Keyboard Portable keyboard Developing keyboard players and varied practice",
    "specSource": "https://jamunamusic.com/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "punjabi-dhol",
    "name": "Jamuna Punjabi Dhol",
    "type": "Percussion",
    "brand": "Jamuna",
    "kind": "Dhol",
    "finish": "Traditional decorated wooden shell",
    "description": "A handcrafted Punjabi dhol with one leather head and one synthetic head, intended for bhangra and live folk music.",
    "details": "The two playing surfaces produce contrasting rhythmic voices, used in Punjabi folk music and bhangra. Jamuna lists this model with a straight wooden shell and traditional decoration. Confirm the size, strap and sticks before buying.",
    "suitable": "Bhangra, folk ensembles and live celebrations",
    "specs": {
      "Heads": "One leather, one synthetic",
      "Shell": "Wood",
      "Style": "Punjabi dhol"
    },
    "image": "assets/dhol-decorated.webp",
    "images": [
      "assets/dhol-decorated.webp"
    ],
    "direct": true,
    "catalogSource": "https://jamunamusic.com/indian-traditional-instruments/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Jamuna Punjabi Dhol Dhol Bhangra, folk ensembles and live celebrations",
    "specSource": "https://jamunamusic.com/product/punjabi-dhol-handmade-bhangra-drum/",
    "specSourceLabel": "Jamuna product listing",
    "url": "https://jamunamusic.com/product/punjabi-dhol-handmade-bhangra-drum/"
  },
  {
    "id": "ibanez-grx",
    "name": "Ibanez GRX70QA Electric Guitar",
    "type": "Guitar",
    "brand": "Ibanez",
    "kind": "Electric guitar",
    "finish": "Sunburst · GRX70QA-SB",
    "description": "A sunburst electric guitar from Ibanez’s GRX range, listed for players exploring electric rhythm and lead playing.",
    "details": "The GRX70QA-SB is an electric model in Jamuna’s guitar catalogue. Try its neck and pickup selections with an amplifier to judge comfort and sound. For a first electric setup, remember to budget for an amplifier, cable and tuner as well as the guitar itself.",
    "suitable": "Electric lead and rhythm practice",
    "specs": {
      "Model": "GRX70QA-SB",
      "Finish": "Sunburst"
    },
    "image": "assets/guitar-sunburst-electric.webp",
    "images": [
      "assets/guitar-sunburst-electric.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Ibanez GRX70QA Electric Guitar Electric guitar Electric lead and rhythm practice",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  },
  {
    "id": "ibanez-grg",
    "name": "Ibanez GRG170DX Electric Guitar",
    "type": "Guitar",
    "brand": "Ibanez",
    "kind": "Electric guitar",
    "finish": "Silver · GRG170DX SV",
    "description": "A six-string silver electric guitar, useful for exploring amplified lead and rhythm playing.",
    "details": "The GRG170DX SV is listed in Jamuna’s Ibanez electric range. It can be considered alongside the GRX models for differences in neck feel, pickup response and hardware. Test the actual instrument through a suitable amplifier before choosing.",
    "suitable": "Electric guitar performance and practice",
    "specs": {
      "Strings": "6",
      "Model": "GRG170DX SV",
      "Finish": "Silver"
    },
    "image": "assets/guitar-silver-electric.webp",
    "images": [
      "assets/guitar-silver-electric.webp"
    ],
    "direct": false,
    "catalogSource": "https://jamunamusic.com/guitars/",
    "representative": true,
    "photoNote": "Representative shop photograph — exact model may differ.",
    "tags": "Ibanez GRG170DX Electric Guitar Electric guitar Electric guitar performance and practice",
    "specSource": "https://jamunamusic.com/guitars/",
    "specSourceLabel": "Jamuna catalogue listing"
  }
];

const $ = id => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const phone = '918268888802';
const whatsapp = text => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
const enquiry = p => whatsapp(`Hello Jamuna Musicals, please share the current price and availability of ${p.name}.`);
const byId = id => items.find(p => p.id === id);
const typeLabels = { All:'All instruments', Harmonium:'Harmoniums', Guitar:'Guitars', Keyboard:'Keyboards', Percussion:'Percussion' };
const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
function readIds(key) {
  try { const data = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(data) ? [...new Set(data.filter(id => byId(id)))] : []; }
  catch { return []; }
}
function writeIds(key, ids) { try { localStorage.setItem(key, JSON.stringify(ids)); } catch {} }
let saved = readIds('jamuna-saved');
let recent = readIds('jamuna-recent').slice(0,3);
let compared = [];
let category = 'All';
let shown = 18;
const PAGE_SIZE = 18;
let current = null;
let galleryIndex = 0;
let toastTimer;
let dialogOrigin = null;
const liveUrl = 'https://oreoshake03.github.io/Jamuna_Musicals_Website/';

function notify(text, actionLabel = '', action = null) {
  clearTimeout(toastTimer);
  $('toastText').textContent = text;
  $('toastAction').hidden = !action;
  $('toastAction').textContent = actionLabel;
  $('toastAction').onclick = action ? () => { hideToast(); action(); } : null;
  // Native modal dialogs block interaction with page-level toasts. Announce updates inside the active dialog instead.
  const active = document.querySelector('dialog[open]');
  if (active) {
    let status = active.querySelector('.modal-status');
    if (!status) { status = document.createElement('p'); status.className = 'modal-status'; status.setAttribute('role','status'); active.append(status); }
    status.textContent = text;
    return;
  }
  $('toast').hidden = false;
  toastTimer = setTimeout(hideToast, 4500);
}
function hideToast() { $('toast').hidden = true; clearTimeout(toastTimer); }
$('toastClose').addEventListener('click', hideToast);
function openDialog(dialog) {
  const already = document.querySelector('dialog[open]');
  if (!already) dialogOrigin = document.activeElement;
  if (already && already !== dialog) { already.dataset.switching = 'true'; already.close(); }
  hideToast();
  const status = dialog.querySelector('.modal-status'); if (status) status.remove();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('[data-close]')?.focus({preventScroll:true});
}
all('dialog').forEach(dialog => {
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.dataset.switching) { delete dialog.dataset.switching; return; }
    if (document.querySelector('dialog[open]')) return;
    if (dialogOrigin?.isConnected) dialogOrigin.focus({preventScroll:true});
    dialogOrigin = null;
    if (dialog === $('productDialog')) clearProductUrl();
  });
});
all('[data-close]').forEach(btn => btn.addEventListener('click', () => btn.closest('dialog').close()));

// Catalogue search, category/brand filters and sorting.
const brandOptions = [...new Set(items.map(p => p.brand))].sort();
brandOptions.forEach(brand => $('brandFilter').add(new Option(brand, brand)));
function getMatches() {
  const terms = $('search').value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const brand = $('brandFilter').value;
  const list = items.filter(p => {
    const hay = normalize([p.name,p.type,p.description,p.brand,p.kind,p.finish,p.tags,p.suitable,...Object.values(p.specs||{})].join(' '));
    return (category === 'All' || p.type === category) && (brand === 'All' || p.brand === brand) && terms.every(term => hay.includes(term));
  });
  if ($('sort').value !== 'featured') list.sort((a,b) => a.name.localeCompare(b.name) * ($('sort').value === 'az' ? 1 : -1));
  return list;
}
function productCard(p) {
  return `<article class="product" data-product="${p.id}">
    <figure><button class="picture" data-detail="${p.id}" aria-label="View details of ${p.name}"><img src="${p.image}" alt="${p.representative ? p.type+' category photograph' : p.name}" width="400" height="300" loading="lazy" decoding="async"></button>
      <button class="icon-button save-item" data-save="${p.id}" aria-pressed="false" aria-label="Save ${p.name}">${icon('heart')}</button>
      ${p.representative ? `<span class="photo-count representative-label">Representative photo</span>` : p.images.length > 1 ? `<span class="photo-count">${p.images.length} photos</span>` : ''}
    </figure><div class="info"><div class="product-meta"><span>${p.brand}</span><span>${p.type}</span></div>
      <h3><button data-detail="${p.id}">${p.name}</button></h3><p class="product-description">${p.description}</p><p class="product-use"><strong>Suited to:</strong> ${p.suitable}</p>
      <div class="links"><button class="outline" data-detail="${p.id}">View details ${icon('arrow')}</button><a class="btn" href="${enquiry(p)}" aria-label="Enquire about ${p.name} on WhatsApp">${icon('chat')} Enquire</a></div>
      <button class="compare-option" data-compare="${p.id}" aria-pressed="false" aria-label="Add ${p.name} to comparison"><span class="compare-box">${icon('check')}</span><span>Compare instrument</span></button>
    </div></article>`;
}
function render() {
  const list = getMatches();
  $('grid').innerHTML = list.length ? list.slice(0,shown).map(productCard).join('') : `<div class="empty-state">${icon('search')}<h3>No matching instruments</h3><p>Try a different model name or remove a filter. You can also ask the shop about instruments not listed here.</p><button class="outline" id="emptyReset">Show all instruments</button><a class="text-link" href="https://wa.me/c/${phone}">Explore WhatsApp catalogue ${icon('external')}</a></div>`;
  $('results').textContent = list.length ? `Showing ${Math.min(shown,list.length)} of ${list.length} ${list.length===items.length?'instruments':'matches'}${list.length===items.length?'':' · '+items.length+' in catalogue'}` : 'No matching instruments';
  $('loadMoreWrap').hidden=list.length<=shown;
  $('loadMore').textContent=`Show ${Math.min(PAGE_SIZE,Math.max(0,list.length-shown))} more instruments`;
  $('loadProgress').textContent=`${Math.min(shown,list.length)} of ${list.length} displayed`;
  $('clearSearch').hidden = !$('search').value;
  $('reset').hidden = category === 'All' && !$('search').value && $('sort').value === 'featured' && $('brandFilter').value === 'All';
  all('[data-filter]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    button.querySelector('span').textContent = items.filter(p => button.dataset.filter === 'All' || p.type === button.dataset.filter).length;
  });
  updateSaved(); updateCompare();
}
function reset() { shown=PAGE_SIZE; category='All'; $('search').value=''; $('brandFilter').value='All'; $('sort').value='featured'; render(); }
function setCategory(value, query = '') { shown=PAGE_SIZE; category=value; $('search').value=query; $('brandFilter').value='All'; render(); }
function renderFiltered(){shown=PAGE_SIZE;render();}
$('search').addEventListener('input', renderFiltered);
$('loadMore').addEventListener('click',()=>{const prev=shown;shown+=PAGE_SIZE;render();const firstNew=$('grid').children[prev];if(firstNew){firstNew.scrollIntoView({block:'nearest'});firstNew.querySelector('[data-detail]')?.focus({preventScroll:true});}});
$('clearSearch').addEventListener('click', () => { $('search').value=''; renderFiltered(); $('search').focus(); });
$('sort').addEventListener('change', renderFiltered);
$('brandFilter').addEventListener('change', renderFiltered);
$('reset').addEventListener('click', reset);
all('[data-filter]').forEach(button => button.addEventListener('click', () => { category=button.dataset.filter; renderFiltered(); }));
all('[data-category]').forEach(link => link.addEventListener('click', () => setCategory(link.dataset.category,link.dataset.query || '')));
$('grid').addEventListener('click', e => {
  const saveBtn=e.target.closest('[data-save]'), detailBtn=e.target.closest('[data-detail]'), compareBtn=e.target.closest('[data-compare]');
  if (saveBtn) toggleSave(saveBtn.dataset.save);
  else if (detailBtn) detail(detailBtn.dataset.detail);
  else if (compareBtn) toggleCompare(compareBtn.dataset.compare);
  else if (e.target.closest('#emptyReset')) reset();
});

// Saved instruments are stored locally. No account or backend is needed.
function toggleSave(id) {
  const p=byId(id); if(!p) return;
  const wasSaved=saved.includes(id);
  saved=wasSaved?saved.filter(x=>x!==id):[...saved,id]; writeIds('jamuna-saved',saved);
  updateSaved();
  notify(`${p.name} ${wasSaved?'removed from':'added to'} your shortlist.`,wasSaved?'':'View',wasSaved?null:openSaved);
}
function updateSaved() {
  $('count').textContent=saved.length; $('headerCount').textContent=saved.length;
  $('savedHeader').classList.toggle('has-items',saved.length>0);
  $('savedHeader').setAttribute('aria-label',`Open saved instruments (${saved.length})`);
  all('[data-save]').forEach(b=>{const yes=saved.includes(b.dataset.save);b.setAttribute('aria-pressed',String(yes));b.setAttribute('aria-label',`${yes?'Remove':'Save'} ${byId(b.dataset.save).name}${yes?' from shortlist':''}`);});
  if(current){const yes=saved.includes(current.id);$('detailSave').setAttribute('aria-pressed',String(yes));$('detailSave').querySelector('span').textContent=yes?'Saved':'Save instrument';}
  if($('savedDialog').open) renderSaved();
}
function renderSaved() {
  const list=saved.map(byId).filter(Boolean);
  $('savedSubtitle').textContent=list.length?`${list.length} instrument${list.length===1?'':'s'} in your shortlist.`:'Keep your favourite instruments together.';
  $('savedList').innerHTML=list.length?list.map(p=>`<div class="saved-row"><img src="${p.image}" alt="" width="76" height="76"><div class="saved-copy"><button data-detail="${p.id}">${p.name}</button><small>${p.type} · ${p.brand}</small><a class="text-link" href="${enquiry(p)}">Enquire ${icon('external')}</a></div><button class="icon-button" data-remove="${p.id}" aria-label="Remove ${p.name}">${icon('close')}</button></div>`).join(''):`<div class="empty-state">${icon('heart')}<h3>No saved instruments yet</h3><p>Use the heart on an instrument to save it here.</p><button class="outline" data-close-saved>Browse instruments</button></div>`;
  ['sendSaved','copySaved','clearSaved'].forEach(id=>$(id).disabled=!list.length);
}
function openSaved(){ renderSaved(); openDialog($('savedDialog')); }
$('savedToggle').addEventListener('click',openSaved);$('savedHeader').addEventListener('click',openSaved);
$('savedList').addEventListener('click',e=>{
  const remove=e.target.closest('[data-remove]'), details=e.target.closest('[data-detail]');
  if(remove){toggleSave(remove.dataset.remove);($('savedList').querySelector('[data-remove]')||$('savedDialog').querySelector('[data-close]')).focus();}
  else if(details)detail(details.dataset.detail);
  else if(e.target.closest('[data-close-saved]')){dialogOrigin=null;$('savedDialog').close();$('products').scrollIntoView();$('search').focus({preventScroll:true});}
});
$('clearSaved').addEventListener('click',()=>{
  saved=[];writeIds('jamuna-saved',saved);updateSaved();notify('Shortlist cleared.');$('savedDialog').querySelector('[data-close]').focus();
});
function listMessage(ids) {return 'Hello Jamuna Musicals, please share the current price and availability of these instruments:\n'+ids.map(id=>'- '+byId(id).name).join('\n');}
$('sendSaved').addEventListener('click',()=>{if(saved.length)location.href=whatsapp(listMessage(saved));});
async function copyText(text) {
  try { if(navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch {}
  try {const root=document.querySelector('dialog[open]')||document.body;const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.cssText='position:fixed;left:-9999px;top:0';root.append(area);area.select();const result=document.execCommand('copy');area.remove();return result;}catch{return false;}
}
$('copySaved').addEventListener('click',async()=>{if(saved.length)notify(await copyText(saved.map(id=>byId(id).name).join('\n'))?'Shortlist copied.':'Could not copy automatically. Use the WhatsApp enquiry instead.');});

// Comparison bar and comparison table (maximum three instruments).
function toggleCompare(id) {
  if(!byId(id))return;
  const already=compared.includes(id);
  if(!already && compared.length>=3){notify('Compare up to three instruments. Remove one to add another.');return;}
  compared=already?compared.filter(x=>x!==id):[...compared,id];updateCompare();
  if(!already && compared.length===1)notify('Instrument added. Select another to compare.');
}
function updateCompare(){
  all('[data-compare]').forEach(btn=>{const selected=compared.includes(btn.dataset.compare);btn.setAttribute('aria-pressed',String(selected));btn.setAttribute('aria-label',`${selected?'Remove':'Add'} ${byId(btn.dataset.compare).name} ${selected?'from':'to'} comparison`);btn.querySelector('span:last-child').textContent=selected?'Selected for comparison':'Compare instrument';});
  if(current){const yes=compared.includes(current.id);$('detailCompare').setAttribute('aria-pressed',String(yes));$('detailCompare').querySelector('span').textContent=yes?'Selected':'Compare';}
  $('compareBar').hidden=!compared.length;document.body.classList.toggle('compare-active',!!compared.length);
  $('compareCount').textContent=`${compared.length} selected`;$('compareInstruction').textContent=compared.length===1?'Select one more instrument':'Compare side by side';
  $('compareButtonCount').textContent=compared.length?`(${compared.length})`:'';$('openCompare').disabled=compared.length<2;
  $('compareThumbs').innerHTML=compared.map(id=>{const p=byId(id);return `<button class="compare-thumb" data-compare-remove="${id}" aria-label="Remove ${p.name} from comparison" title="Remove ${p.name}"><img src="${p.image}" alt=""></button>`;}).join('');
  if($('compareDialog').open)renderComparison();
}
$('compareThumbs').addEventListener('click',e=>{const btn=e.target.closest('[data-compare-remove]');if(btn)toggleCompare(btn.dataset.compareRemove);});
$('clearCompare').addEventListener('click',()=>{compared=[];updateCompare();notify('Comparison cleared.');});
function renderComparison(){
  const list=compared.map(byId);
  const specsKeys=[...new Set(list.flatMap(p=>Object.keys(p.specs||{})))];
  if(list.length<2){$('comparisonTable').innerHTML=`<div class="empty-state"><h3>Choose at least two instruments</h3><p>Return to the catalogue to add another instrument.</p><button class="outline" data-close-comparison>Continue browsing</button></div>`;$('sendCompare').disabled=!list.length;return;}
  $('sendCompare').disabled=false;
  $('comparisonTable').innerHTML=`<div class="comparison-scroll" tabindex="0" aria-label="Scrollable instrument comparison"><table class="comparison-table"><thead><tr><th scope="col">Instrument</th>${list.map(p=>`<th scope="col"><img src="${p.image}" alt="${p.representative?p.type+' category photograph':p.name}">${p.representative?'<small class="comparison-photo-note">Representative photo</small>':''}<strong>${p.name}</strong><br><button class="text-button" data-compare-remove="${p.id}">Remove</button></th>`).join('')}</tr></thead><tbody>${[['Brand','brand'],['Type','kind'],['Design / model','finish'],['Description','description'],['Suited to','suitable']].map(([name,field])=>`<tr><th scope="row">${name}</th>${list.map(p=>`<td>${p[field]}</td>`).join('')}</tr>`).join('')}${specsKeys.map(key=>`<tr><th scope="row">${key}</th>${list.map(p=>`<td>${p.specs?.[key]||'—'}</td>`).join('')}</tr>`).join('')}<tr><th scope="row">Current price</th>${list.map(p=>`<td><a class="text-link" href="${p.direct?p.url:enquiry(p)}">${p.direct?'View online price':'Ask the shop'} ${icon('external')}</a></td>`).join('')}</tr><tr><th scope="row">More details</th>${list.map(p=>`<td><button class="outline" data-detail="${p.id}">View instrument</button></td>`).join('')}</tr></tbody></table></div>`;
}
$('openCompare').addEventListener('click',()=>{if(compared.length>=2){renderComparison();openDialog($('compareDialog'));}});
$('comparisonTable').addEventListener('click',e=>{const remove=e.target.closest('[data-compare-remove]'),details=e.target.closest('[data-detail]');if(remove){toggleCompare(remove.dataset.compareRemove);($('comparisonTable').querySelector('[data-compare-remove]')||$('compareDialog').querySelector('[data-close]')).focus();}else if(details)detail(details.dataset.detail);else if(e.target.closest('[data-close-comparison]'))$('compareDialog').close();});
$('sendCompare').addEventListener('click',()=>{if(compared.length)location.href=whatsapp(listMessage(compared));});

// Product details, alternate photographs, related products and recently viewed history.
function miniCard(p){return `<button class="mini-product" data-detail="${p.id}"><img src="${p.image}" alt="" loading="lazy" width="68" height="68"><span>${p.name}<small>${p.type}</small></span>${icon('right')}</button>`;}
function renderRecent(){const list=recent.map(byId).filter(Boolean);$('recentSection').hidden=!list.length;$('recentGrid').innerHTML=list.map(miniCard).join('');}
function detail(id){
  const p=byId(id);if(!p)return;current=p;galleryIndex=0;
  $('detailTitle').textContent=p.name;$('detailType').textContent=`${p.brand} / ${p.type}`;$('detailDescription').textContent=p.details; $('detailSuitable').textContent=p.suitable; $('detailPhotoNote').textContent=p.photoNote||''; $('detailPhotoNote').hidden=!p.photoNote;
  $('detailFacts').innerHTML=[['Brand',p.brand],['Instrument type',p.kind],['Design / model',p.finish],...Object.entries(p.specs||{})].map(([key,val])=>`<div><dt>${key}</dt><dd>${val}</dd></div>`).join('');
  $('detailEnquire').href=enquiry(p);$('detailStore').hidden=!(p.direct||p.catalogSource);$('detailStore').href=p.direct?p.url:p.catalogSource;$('detailStore').innerHTML=(p.direct?'Check price online':'Browse official range')+' '+icon('external'); $('detailSpecsSource').hidden=!p.specSource;if(p.specSource){$('detailSpecsSource').href=p.specSource;$('detailSpecsSource').innerHTML=p.specSourceLabel+' '+icon('external');}
  $('galleryThumbs').innerHTML=p.images.length>1?p.images.map((src,i)=>`<button data-gallery="${i}" aria-label="Show photo ${i+1}" aria-pressed="${i===0}"><img src="${src}" alt="" width="70" height="70"></button>`).join(''):'';
  const related=items.filter(other=>other.type===p.type&&other.id!==p.id).slice(0,3);$('relatedSection').hidden=!related.length;$('relatedGrid').innerHTML=related.map(miniCard).join('');
  setGallery(0);recent=[id,...recent.filter(x=>x!==id)].slice(0,3);writeIds('jamuna-recent',recent);renderRecent();
  openDialog($('productDialog'));updateSaved();updateCompare();
}
function setGallery(index){if(!current)return;galleryIndex=(index+current.images.length)%current.images.length;$('detailImage').src=current.images[galleryIndex];$('detailImage').alt=current.representative?`${current.type} category photograph (representative)`:`${current.name} — photo ${galleryIndex+1} of ${current.images.length}`;$('galleryPrev').hidden=$('galleryNext').hidden=current.images.length<2;all('[data-gallery]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.gallery===galleryIndex)));}
$('galleryPrev').addEventListener('click',()=>setGallery(galleryIndex-1));$('galleryNext').addEventListener('click',()=>setGallery(galleryIndex+1));
$('galleryThumbs').addEventListener('click',e=>{const b=e.target.closest('[data-gallery]');if(b)setGallery(+b.dataset.gallery);});
$('productDialog').addEventListener('keydown',e=>{if(current?.images.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();setGallery(galleryIndex+(e.key==='ArrowLeft'?-1:1));}});
$('detailSave').addEventListener('click',()=>{if(current)toggleSave(current.id);});$('detailCompare').addEventListener('click',()=>{if(current)toggleCompare(current.id);});
['relatedGrid','recentGrid'].forEach(id=>$(id).addEventListener('click',e=>{const b=e.target.closest('[data-detail]');if(b)detail(b.dataset.detail);}));
$('clearRecent').addEventListener('click',()=>{recent=[];writeIds('jamuna-recent',recent);renderRecent();notify('Recently viewed history cleared.');});
function shareUrl(p){const url=new URL(liveUrl);url.searchParams.set('instrument',p.id);url.hash='products';return url.href;}
function clearProductUrl(){try{const url=new URL(location.href);if(url.searchParams.has('instrument')){url.searchParams.delete('instrument');history.replaceState(null,'',url);}}catch{}}
$('detailShare').addEventListener('click',async()=>{
  if(!current)return;const url=shareUrl(current);
  if(navigator.share){try{await navigator.share({title:current.name,text:`${current.name} at Jamuna Musicals`,url});return;}catch(err){if(err.name==='AbortError')return;}}
  const copied=await copyText(url);
  if(copied)notify('Product link copied to clipboard.');else{let link=$('productDialog').querySelector('.share-fallback');if(!link){link=document.createElement('a');link.className='text-link share-fallback';$('productDialog').append(link);}link.href=url;link.textContent=url;notify('Select or copy the product link below.');}
});
$('detailContact').addEventListener('click',()=>{
  if(!current)return;const p=current;dialogOrigin=null;$('productDialog').close();
  const categoryName={Harmonium:'Harmonium',Guitar:'Guitar',Keyboard:'Keyboard',Percussion:'Tabla / percussion'}[p.type]||'Other';
  $('instrumentSelect').value=categoryName;
  const field=$('message');const intro=`I am interested in ${p.name}. Please share the current price and availability.`;
  if(!field.value.trim())field.value=intro;else if(!field.value.includes(p.name)&&field.value.length+intro.length+1<=500)field.value+='\n'+intro;
  field.setCustomValidity('');updateMessage();$('contactForm').scrollIntoView({block:'start'});$('customerName').focus({preventScroll:true});
});

// Manual hero photography carousel. No automatic motion or timers.
const slides=[
  {src:'assets/harmonium-hero.webp',alt:'Jamuna wooden harmonium with carved cover and red bellows',title:'Jamuna harmoniums',subtitle:'Indian classical instruments',category:'Harmonium',label:'Explore harmoniums'},
  {src:'assets/tabla-hero.webp',alt:'Jamuna tabla set with two drums',title:'Tabla and percussion',subtitle:'Traditional Indian instruments',category:'Percussion',label:'Explore percussion'},
  {src:'assets/blue-harmonium-lifestyle.webp',alt:'Blue Jamuna harmonium displayed in a room',title:'Blue Jamuna harmonium',subtitle:'Explore the harmonium range',category:'Harmonium',label:'Browse harmoniums'}
];
let slideIndex=0;
function showSlide(index){slideIndex=(index+slides.length)%slides.length;const s=slides[slideIndex];$('heroImage').src=s.src;$('heroImage').alt=s.alt;$('heroCaption').textContent=s.title;$('heroSub').textContent=s.subtitle;$('heroBrowse').dataset.category=s.category;$('heroBrowse').innerHTML=s.label+' '+icon('arrow');$('heroIndex').textContent=`${slideIndex+1} / ${slides.length}`;}
$('heroPrev').addEventListener('click',()=>showSlide(slideIndex-1));$('heroNext').addEventListener('click',()=>showSlide(slideIndex+1));

// Contact form: prepare a message without transmitting any information until the visitor continues to WhatsApp.
function composeMessage(){const name=$('customerName').value.trim()||'[Your name]', type=$('instrumentSelect').value, message=$('message').value.trim()||'[Your message]';return `Hello Jamuna Musicals,\nMy name is ${name}.\nInstrument: ${type}\n${message}`;}
function updateMessage(){$('charCount').textContent=`${$('message').value.length} / 500`;$('messagePreview').textContent=composeMessage();}
['customerName','message','instrumentSelect'].forEach(id=>$(id).addEventListener('input',()=>{$(id).setCustomValidity?.('');updateMessage();}));
all('[data-prompt]').forEach(btn=>btn.addEventListener('click',()=>{const field=$('message'),prompt=btn.dataset.prompt;if(!field.value.includes(prompt)){const next=field.value.trim()?field.value.trim()+'\n'+prompt:prompt;if(next.length>500){notify('Your message is nearly full. Edit it to add another question.');return;}field.value=next;field.setCustomValidity('');updateMessage();}field.focus({preventScroll:true});}));
$('contactForm').addEventListener('submit',e=>{e.preventDefault();for(const id of ['customerName','message']){const field=$(id);if(!field.value.trim()){field.setCustomValidity('Please enter a value, not only spaces.');field.reportValidity();return;}}location.href=whatsapp(composeMessage());});

// Mobile navigation, active section indicator and search keyboard shortcut.
function closeMenu(){ $('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false');$('menu').setAttribute('aria-label','Open menu');$('menu').innerHTML=icon('menu'); }
$('menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open));$('menu').setAttribute('aria-label',open?'Close menu':'Open menu');$('menu').innerHTML=icon(open?'close':'menu');});
$('nav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('pointerdown',e=>{if($('nav').classList.contains('open')&&!e.target.closest('.site-header'))closeMenu();});
function focusSearch(){closeMenu();$('products').scrollIntoView({block:'start'});$('search').focus({preventScroll:true});}
$('searchHeader').addEventListener('click',focusSearch);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){closeMenu();$('menu').focus();}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();focusSearch();}});
let scrollScheduled=false;
function updateNavigation(){const header=document.querySelector('.site-header');header.classList.toggle('scrolled',scrollY>20);let active='';for(const id of ['instruments','products','about','contact']){if($(id).getBoundingClientRect().top<=header.offsetHeight+100)active=id;}all('#nav a[href^="#"]').forEach(link=>{if(link.hash==='#'+active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});scrollScheduled=false;}
window.addEventListener('scroll',()=>{if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateNavigation);}},{passive:true});window.addEventListener('resize',()=>{if(innerWidth>820)closeMenu();updateNavigation();});
// Synchronise saved items if the visitor modifies the shortlist in another tab.
window.addEventListener('storage',e=>{if(e.key==='jamuna-saved'){saved=readIds('jamuna-saved');updateSaved();}if(e.key==='jamuna-recent'){recent=readIds('jamuna-recent').slice(0,3);renderRecent();}});
render();renderRecent();updateMessage();updateNavigation();
try{const requested=new URL(location.href).searchParams.get('instrument');if(byId(requested))detail(requested);}catch{}
