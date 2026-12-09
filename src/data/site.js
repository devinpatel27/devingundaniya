import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

// Single source of truth for chapters, contact details and socials (used by Navbar, Footer, Hero, Contact).

/** Page chapters in order. `n` is the running folio number shown in section heads and the nav. */
export const chapters = [
  { id: 'work', label: 'Work', n: '01' },
  { id: 'arcade', label: 'Arcade', n: '02' },
  { id: 'about', label: 'About', n: '03' },
  { id: 'expertise', label: 'Expertise', n: '04' },
  { id: 'skills', label: 'Stack', n: '05' },
  { id: 'experience', label: 'Journey', n: '06' },
  { id: 'ai-eval', label: 'AI Lab', n: '07' },
  { id: 'testimonials', label: 'Voices', n: '08' },
  { id: 'contact', label: 'Contact', n: '09' },
]

/** Chapters shown inline in the desktop navbar (the full list lives in the menu). */
export const primaryNav = ['work', 'arcade', 'about', 'expertise', 'ai-eval'].map((id) => chapters.find((c) => c.id === id))

export const chapter = (id) => chapters.find((c) => c.id === id)

export const contact = {
  email: 'hello@devingundaniya.com',
  phone: '+91 81419 45589',
  phoneHref: 'tel:+918141945589',
  whatsapp: 'https://wa.me/918141945589',
  location: 'Ahmedabad, IN',
  resume: '/Devin_Gundaniya.pdf',
}

/** Links for the mobile bottom bar. */
export const dock = {
  instagram: 'https://instagram.com/devin_patel27',
  linkedin: 'https://in.linkedin.com/in/devin-gundaniya',
  phone: '+918866138815',
  shareUrl: 'https://devingundaniya.com/',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/devinpatel27', icon: FiGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/devin-gundaniya', icon: FiLinkedin },
  { label: 'Email', href: `mailto:${contact.email}`, icon: FiMail },
]
