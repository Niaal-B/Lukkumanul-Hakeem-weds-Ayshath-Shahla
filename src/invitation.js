// All text on the invitation lives here.

export const invitation = {
  cover: {
    title: 'Wedding Invitation',
    family: 'K.T HOUSE', // shown at the bottom of the cover
    hint: 'Tap to open',
    date: 'Sunday · 17 January 2027', // shown under the names on the cover
  },

  bismillah: 'In the name of Allah, the most beneficent, the most merciful',

  host: {
    name: 'K.T House',
    place: 'Maniyampara',
    // extra lines shown under the place
    people: ['Late Mr. K.T Abdulla', 'Mrs. Thahira P.T (Wife)'],
  },

  invite:
    'cordially invites and requests your presence with your family to attend and grace the auspicious day of the wedding of',

  groom: {
    name: 'Lukkumanul Hakeem K.T',
    lineage: [
      'S/o Late Mr. K.T Abdulla & Mrs. Thahira P.T',
      'Grand S/o Late Yousuf Haji Kandal & Late P.T Ibrahim Master',
    ],
  },

  bride: {
    name: 'Ayshath Shahla',
    lineage: [
      'D/o Mr. Mohammed K & Mrs. Zainaba',
      'Grand D/o Late Abbas Niduvambady & Late Kadar Mugu',
      'Shahla Manzil, America Road, Kalathur,',
      'Via-Kumbala, Kasaragod.',
    ],
  },

  details: {
    opener: 'Insha Allah',
    day: 'on Sunday',
    date: '17 January, 2027',
    hijri: "(Hijri 1448 Sha'ban 09)",
    event: { label: 'Nikah:', text: '11 am at K.T House' },
    note: '', // optional extra line, e.g. 'thereafter lunch till 2 pm'
  },

  // tel: is the dialable number, label is what's displayed
  contacts: [
    { tel: '+919895284511', label: '+91 9895284511' },
    { tel: '+919745023663', label: '+91 9745023663' },
  ],

  // The QR code is generated from this link automatically
  mapUrl: 'https://www.google.com/maps?q=12.650602340698242,75.04692077636719&z=17&hl=en',
}
