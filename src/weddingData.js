import heroPortrait from '../Images/IMG-20261123-WA0004.jpg'
import storyPortrait from '../Images/IMG-20261123-WA0000.jpg'
import joyfulPortrait from '../Images/IMG-20261123-WA0005.jpg'
import tenderPortrait from '../Images/IMG-20261123-WA0006.jpg'
import couplePortrait from '../Images/IMG-20261123-WA0008.jpg'
import celebrationPortrait from '../Images/IMG-20261123-WA0010.jpg'
import gardenPortrait from '../Images/IMG-20261123-WA0011.jpg'

// Change these details to personalize the invitation.
export const wedding = {
  couple: {
    firstNameOne: 'Shayo',
    firstNameTwo: 'Christiana',
    fullNameOne: 'Ishaya Daniel Badar',
    fullNameTwo: 'Christiana David Maiwanki',
    initials: 'S & C',
  },
  date: {
    iso: '2026-12-30T10:00:00+01:00',
    weekday: 'Wednesday',
    short: '30 December 2026',
    replyBy: '23 December 2026',
  },
  location: {
    name: 'Living Faith Church',
    address: 'Yimirshika, Hawul L.G.A., Borno State',
    reception: 'Mr. Daniel Badar Mshelizah’s Residence',
    mapUrl: 'https://maps.google.com/?q=Yimirshika,Hawul,Borno,Nigeria',
  },
  heroImage: heroPortrait,
  storyImage: storyPortrait,
  story: [
    'Some of life’s loveliest beginnings are the ones we never could have planned. In each other, we found laughter, kindness, and a place that feels like home.',
    'With grateful hearts and our families by our side, we’re stepping into a new chapter together. It wouldn’t feel complete without the people we love there to share it with us.',
  ],
  events: [
    {
      label: 'The ceremony',
      title: 'A promise, for always',
      time: '10:00 AM',
      venue: 'Living Faith Church',
      address: 'Yimirshika, Hawul L.G.A., Borno State',
      mapUrl: 'https://maps.google.com/?q=Yimirshika,Hawul,Borno,Nigeria',
    },
    {
      label: 'The reception',
      title: 'An afternoon of joy',
      time: 'Following the ceremony',
      venue: 'Mr. Daniel Badar Mshelizah’s Residence',
      address: 'Yimirshika, Hawul L.G.A., Borno State',
      mapUrl: 'https://maps.google.com/?q=Yimirshika,Hawul,Borno,Nigeria',
    },
  ],
  gallery: [
    { src: heroPortrait, alt: 'Shayo and Christiana together in their wedding attire', className: 'gallery-tall' },
    { src: joyfulPortrait, alt: 'A joyful portrait of the couple', className: '' },
    { src: tenderPortrait, alt: 'The couple sharing a tender moment', className: '' },
    { src: couplePortrait, alt: 'A portrait of the bride and groom', className: '' },
    { src: celebrationPortrait, alt: 'Shayo and Christiana celebrating together', className: '' },
    { src: gardenPortrait, alt: 'The couple together in a beautiful garden', className: '' },
  ],
  contact: {
    email: 'hello@example.com',
    instagram: 'https://instagram.com/',
    hashtag: '#ShayoAndChristiana',
    whatsappNumbers: ['+2348162605643', '+2348067542602'],
  },
}
