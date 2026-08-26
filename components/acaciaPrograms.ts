export interface ProgramDetail {
  id: string;
  title: string;
  subtitle: string;
  faculty: string;
  duration: string;
  credits: string;
  image: string;
  description: string;
  overview: string[];
  curriculum: {
    year: string;
    subjects: string[];
  }[];
  careers: string[];
}

export const programsData: Record<string, ProgramDetail> = {
  'play-group': {
    id: 'play-group',
    title: 'Play Group',
    subtitle: 'Ages 2–2.9 · First Steps',
    faculty: 'Early Years Section',
    duration: 'Ages 2–2.9',
    credits: 'Cambridge Early Years',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1800&auto=format&fit=crop',
    description: 'Foundational stage aligned with the Cambridge Early Years curriculum — play-based and nurturing.',
    overview: [
      'In Play Group, our tiniest learners find their feet through structured play. Every song, puzzle, and puddle is part of a carefully planned Cambridge Early Years journey.',
      'With teachers who specialise in toddlerhood, children settle quickly into what many parents describe as a genuine second home.'
    ],
    curriculum: [
      { year: 'Play Foundations', subjects: ['Sensory Play', 'Songs & Rhymes', 'Motor Skills', 'Social Warm-Up'] },
      { year: 'Gentle Routines', subjects: ['Circle Time', 'Story Moments', 'Outdoor Exploration', 'Rest & Care'] }
    ],
    careers: ['Happy Separations', 'Confident Toddlers', 'Little Talkers', 'Ready for Nursery']
  },
  'nursery': {
    id: 'nursery',
    title: 'Nursery',
    subtitle: 'Ages 3–4 · Phonics & Numeracy',
    faculty: 'Early Years Section',
    duration: 'Ages 3–4',
    credits: 'Cambridge Structured',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1800&auto=format&fit=crop',
    description: 'Cambridge-structured activities develop phonics, numeracy, and creativity.',
    overview: [
      'Nursery at Nicolette is where letters begin to speak and numbers begin to dance. Cambridge-structured activities make phonics and numeracy feel like games.',
      'Creative expression runs through every week — paint days, music, and imaginative play that build confident communicators.'
    ],
    curriculum: [
      { year: 'Letters & Sounds', subjects: ['Phonics Starters', 'Pre-Writing Skills', 'Counting & Patterns', 'Shapes & Space'] },
      { year: 'Creative Me', subjects: ['Art & Craft', 'Music & Movement', 'Role Play Corners', 'Nature Walks'] }
    ],
    careers: ['Sound Blenders', 'Number Friends', 'Little Artists', 'Ready for Kindergarten']
  },
  'kindergarten': {
    id: 'kindergarten',
    title: 'Kindergarten',
    subtitle: 'Ages 4–5 · Guided Exploration',
    faculty: 'Early Years Section',
    duration: 'Ages 4–5',
    credits: 'Primary Preparation',
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1800&auto=format&fit=crop',
    description: 'Our Cambridge program prepares learners for primary through guided exploration and skill-building.',
    overview: [
      'Kindergarten bridges the wonder of early years with the structure of primary. Guided exploration builds early reading fluency, number sense, and scientific curiosity.',
      'Children leave Kindergarten as capable, curious learners — ready to hit the ground running in Lower Primary.'
    ],
    curriculum: [
      { year: 'Emerging Academics', subjects: ['Reading Foundations', 'Writing Readiness', 'Early Maths Mastery', 'Discovery Science'] },
      { year: 'Skills for School', subjects: ['Focus & Independence', 'Collaboration Projects', 'Digital Tasters', 'Presenting Ideas'] }
    ],
    careers: ['Early Readers', 'Number Confident', 'Curious Scientists', 'Primary Ready']
  },
  'lower-primary': {
    id: 'lower-primary',
    title: 'Lower Primary',
    subtitle: 'Ages 5–9 · Inquiry & Independence',
    faculty: 'Primary Section',
    duration: 'Ages 5–9',
    credits: 'Cambridge Primary',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1800&auto=format&fit=crop',
    description: 'Building core literacy, numeracy, and scientific inquiry through structured yet creative lessons.',
    overview: [
      'Lower Primary progressively develops critical thinking and independence. Literacy and numeracy deepen while science, history, geography, and French widen horizons.',
      'Project-based and inquiry-led learning means children don\'t just memorise — they investigate, present, and solve, in classes small enough for every voice to be heard.'
    ],
    curriculum: [
      { year: 'Core Learning', subjects: ['English Literacy', 'Mathematics', 'Scientific Inquiry', 'Humanities & French'] },
      { year: 'Beyond the Book', subjects: ['Real-Life Projects', 'Digital Literacy', 'Arts & Expression', 'Nature Studies'] }
    ],
    careers: ['Fluent Readers', 'Problem Solvers', 'Confident Presenters', 'Ready for the Next Step']
  }
};
