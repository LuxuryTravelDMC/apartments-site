// Contact details and settings used across the whole site.
// Change them here once and every page updates.
// Everything in [BRACKETS] is still to be filled in.
export const site = {
  name: 'Black Bird',
  url: 'https://example.com',
  description: 'Δύο διαμερίσματα, ένα στη Θεσσαλονίκη κι ένα στη Χαλκιδική. Κλείστε απευθείας με τον ιδιοκτήτη.',
  email: '[EMAIL]',
  phoneDisplay: '[ΤΗΛΕΦΩΝΟ]',
  phoneHref: '', // e.g. 'tel:+306900000000'
  host: {
    name: '[ΟΝΟΜΑ]',
    bio: '[Λίγα λόγια για σένα και γιατί φιλοξενείς, σε 2–3 προτάσεις.]',
    languages: '[ΓΛΩΣΣΕΣ]',
  },
  // WhatsApp and Viber: the number in international form, digits only
  // (e.g. '306900000000'). Empty = the buttons lead to the contact page.
  messaging: { whatsapp: '', viber: '' },
  replyHours: '[ΩΡΕΣ, π.χ. 09:00 – 21:00]', // when we answer messages
  // The one reason to book here instead of on a platform (shown next to the
  // booking form and in "Γιατί απευθείας" on the homepage).
  directPerk: {
    title: 'Χαμηλότερη τιμή από τις πλατφόρμες',
    text: 'Κλείνοντας εδώ πληρώνετε λιγότερο από ό,τι στο Booking.com και στο Airbnb.',
  },
  // "Γιατί απευθείας" on the homepage: three short reasons.
  whyDirect: [
    { title: 'Χαμηλότερη τιμή από τις πλατφόρμες', text: 'Κλείνοντας εδώ πληρώνετε λιγότερο από ό,τι στο Booking.com και στο Airbnb.' },
    { title: 'Μιλάτε με τον οικοδεσπότη', text: 'Χωρίς ενδιάμεσους: ρωτάτε ό,τι θέλετε πριν κλείσετε.' },
    { title: '[ΔΕΥΤΕΡΟ ΟΦΕΛΟΣ]', text: '[π.χ. ευέλικτο check-in ή συμβουλές για την περιοχή.]' },
  ],
  // Booking terms, shown next to every booking form, in the FAQ and on /terms.
  booking: {
    responseTime: '5 ώρες',
    deposit: '30% του συνολικού ποσού',
    depositWhen: 'για να επιβεβαιωθεί η κράτηση',
    balance: '[ΠΟΤΕ ΠΛΗΡΩΝΕΤΑΙ ΤΟ ΥΠΟΛΟΙΠΟ]',
    cancellation: 'Δωρεάν ακύρωση έως 7 ημέρες πριν από την άφιξη.',
    finalPrice: 'Η τιμή είναι τελική, χωρίς επιπλέον χρεώσεις.',
  },
  // Big photo at the top of the homepage (name of a photo in photos/).
  heroPhoto: 'home/hero', // placeholder photo for the big hero, to be replaced
  paymentMethod: 'κάρτα',
  // true: search engines are asked not to list the site. When the site goes
  // live, set this to false and delete the first block of public/_headers.
  hideFromSearch: true,
};

// Links for the WhatsApp and Viber buttons (to /contact until a number is set).
export const chat = {
  whatsapp: site.messaging.whatsapp ? `https://wa.me/${site.messaging.whatsapp}` : '/contact',
  viber: site.messaging.viber ? `viber://chat?number=%2B${site.messaging.viber}` : '/contact',
};

export const nav = [
  { href: '/#apartments', label: 'Τα καταλύματα' },
  { href: '/guides', label: 'Οδηγοί περιοχής' },
  { href: '/host', label: 'Ο οικοδεσπότης' },
  { href: '/contact', label: 'Επικοινωνία' },
];
