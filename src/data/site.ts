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
    title: '[ΠΡΟΝΟΜΙΟ ΑΠΕΥΘΕΙΑΣ ΚΡΑΤΗΣΗΣ]',
    text: 'π.χ. έκπτωση ή δώρο καλωσορίσματος για όσους κλείνουν εδώ.',
  },
  // "Γιατί απευθείας" on the homepage: three short reasons.
  whyDirect: [
    { title: '[ΠΡΟΝΟΜΙΟ ΑΠΕΥΘΕΙΑΣ ΚΡΑΤΗΣΗΣ]', text: '[Μία πρόταση: τι κερδίζει ο επισκέπτης.]' },
    { title: 'Μιλάτε με τον οικοδεσπότη', text: 'Χωρίς ενδιάμεσους: ρωτάτε ό,τι θέλετε πριν κλείσετε, με WhatsApp, Viber ή email.' },
    { title: '[ΔΕΥΤΕΡΟ ΟΦΕΛΟΣ]', text: '[π.χ. ευέλικτο check-in ή συμβουλές για την περιοχή.]' },
  ],
  // Booking terms, shown next to every booking form, in the FAQ and on /terms.
  booking: {
    responseTime: '[Χ ΩΡΕΣ]',
    deposit: '[Χ]%',
    depositWhen: 'για να επιβεβαιωθεί η κράτηση',
    balance: '[ΠΟΤΕ ΠΛΗΡΩΝΕΤΑΙ ΤΟ ΥΠΟΛΟΙΠΟ]',
    cancellation: '[ΠΟΛΙΤΙΚΗ ΑΚΥΡΩΣΗΣ, π.χ. δωρεάν ακύρωση έως Χ μέρες πριν]',
    tax: 'Το τέλος ανθεκτικότητας (ΤΑΚΚ) χρεώνεται ξεχωριστά, [Χ] € τη βραδιά.',
    extras: '[ΑΛΛΕΣ ΧΡΕΩΣΕΙΣ, π.χ. καθαριότητα, ή «Καμία άλλη χρέωση»]',
  },
  // Big photo at the top of the homepage (name of a photo in photos/).
  heroPhoto: 'home/hero', // placeholder photo for the big hero, to be replaced
  paymentMethod: '[ΤΡΟΠΟΣ ΠΛΗΡΩΜΗΣ]',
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
