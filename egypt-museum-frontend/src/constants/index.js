export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ERAS = [
  'Predynastic Period','Early Dynastic Period','Old Kingdom','First Intermediate Period',
  'Middle Kingdom','Second Intermediate Period','New Kingdom','Third Intermediate Period',
  'Late Period','Ptolemaic Period','Roman Period',
];

export const EGYPT_TIMELINE = [
  { year: -3100, title: 'Unification of Egypt', era: 'Early Dynastic', description: 'Pharaoh Narmer unites Upper and Lower Egypt, founding the First Dynasty.', color: '#D4AF37' },
  { year: -2560, title: 'Great Pyramid of Giza', era: 'Old Kingdom', description: 'Pharaoh Khufu completes the Great Pyramid, the last standing ancient wonder.', color: '#2ADFCC' },
  { year: -2055, title: 'Middle Kingdom Founded', era: 'Middle Kingdom', description: 'Mentuhotep II reunites Egypt after the First Intermediate Period.', color: '#D4AF37' },
  { year: -1550, title: 'New Kingdom Begins', era: 'New Kingdom', description: 'The Hyksos are expelled; Egypt enters its most prosperous era.', color: '#2ADFCC' },
  { year: -1332, title: 'Tutankhamun Reigns', era: 'New Kingdom', description: 'The boy king restores traditional Egyptian religion after Akhenaten\'s reforms.', color: '#D4AF37' },
  { year: -1279, title: 'Ramesses II Ascends', era: 'New Kingdom', description: 'The most celebrated pharaoh begins a 66-year reign, building Abu Simbel.', color: '#2ADFCC' },
  { year: -332,  title: 'Alexander the Great', era: 'Late Period', description: 'Alexander conquers Egypt and founds Alexandria, beginning Greek influence.', color: '#D4AF37' },
  { year: -51,   title: 'Cleopatra VII Reigns', era: 'Ptolemaic Period', description: 'The last active pharaoh of ancient Egypt ascends the throne.', color: '#2ADFCC' },
  { year: -30,   title: 'Roman Conquest', era: 'Roman Period', description: 'Egypt becomes a province of Rome after the death of Cleopatra.', color: '#D4AF37' },
];

export const MUSEUM_STATS = [
  { label: 'Artifacts', value: '50,000+', icon: '🏺' },
  { label: 'Years of History', value: '5,000+', icon: '⏳' },
  { label: 'Annual Visitors', value: '3M+', icon: '👁' },
  { label: 'Exhibitions', value: '200+', icon: '🏛' },
];

export const EXHIBITIONS = [
  { id: 1, title: 'Secrets of the Valley of Kings', era: 'New Kingdom', year: '1550–1070 BCE', image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80', description: 'Journey into the royal burial chambers of Egypt\'s most powerful pharaohs.', featured: true },
  { id: 2, title: 'The Golden Age of Ramesses', era: 'New Kingdom', year: '1279–1213 BCE', image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800&q=80', description: 'Witness the unparalleled grandeur of Egypt\'s greatest military empire.', featured: false },
  { id: 3, title: 'Mysteries of the Book of the Dead', era: 'Multiple Periods', year: '1550–50 BCE', image: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80', description: 'Explore ancient funerary texts guiding souls through the afterlife.', featured: false },
  { id: 4, title: 'Cleopatra — Last Pharaoh', era: 'Ptolemaic Period', year: '51–30 BCE', image: 'https://images.unsplash.com/photo-1513002749079-1e4aafffafcf?w=800&q=80', description: 'The legendary queen who commanded empires with diplomacy and intellect.', featured: true },
];

export const TESTIMONIALS = [
  { name: 'Dr. Sarah Mitchell', role: 'Archaeologist, Oxford University', text: 'An unparalleled digital journey through Egypt\'s ancient glory. The attention to historical accuracy is remarkable.', rating: 5, avatar: 'SM' },
  { name: 'Ahmed Al-Rashidi', role: 'History Professor, Cairo University', text: 'This museum bridges millennia with breathtaking precision. Every artifact tells a story that feels alive.', rating: 5, avatar: 'AA' },
  { name: 'Maria González', role: 'Art Historian, Madrid', text: 'The most immersive digital museum experience I have ever encountered. Truly world-class.', rating: 5, avatar: 'MG' },
  { name: 'James Chen', role: 'Travel Writer, National Geographic', text: 'Standing before these virtual treasures felt as powerful as visiting Egypt itself.', rating: 5, avatar: 'JC' },
];

export const QUICK_AI_SUGGESTIONS = [
  'Who was Ramesses II?',
  'Tell me about the pyramids',
  'What are hieroglyphics?',
  'Explain mummification',
  'Who was Cleopatra?',
  'What is the Book of the Dead?',
];
