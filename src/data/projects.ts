import type { Project } from '@/types';

// Fallback for Sanity's Projects. Amounts come from src/data/financials.ts.
export const projects: Omit<Project, 'amountSpent'>[] = [
  {
    id: 'orota-playroom-2010',
    featured: true,
    yearStart: 2010,
    title: 'Inside Playroom at Orota Hospital',
    titleTi: 'ኣብ ሆስፒታል ኦሮታ ናይ ውሽጢ ክፍሊ ጸወታ',
    achievement: 'Built playroom (just MLF)',
    achievementTi: 'ክፍሊ ጸወታ ተሃኒጹ (MLF ጥራይ)',
    description:
      'Constructed an indoor playroom at Orota Hospital to give sick children a space for play and healing.',
    descriptionTi:
      'ንሕሙማት ቆልዑ ናይ ጸወታን ምሕዋይን ቦታ ንምሃብ ኣብ ሆስፒታል ኦሮታ ናይ ውሽጢ ክፍሊ ጸወታ ተሃኒጹ።',
  },
  {
    id: 'era-playground-2013',
    yearStart: 2013,
    title: 'Playground & Education Materials',
    titleTi: 'መጻወቲ ቦታን ትምህርታዊ ኣቕሓን',
    achievement:
      'Built playground and education material for kids with Autism & Down Syndrome',
    achievementTi:
      'ንኣውቲዝምን ዳውን ሲንድሮምን ዘለዎም ቆልዑ መጻወቲ ቦታን ትምህርታዊ ኣቕሓን ተሃኒጹ',
    description:
      'Partnered with Era to build a playground and provide educational materials for children with Autism and Down Syndrome.',
    descriptionTi:
      'ምስ Era ብምትሕብባር ንኣውቲዝምን ዳውን ሲንድሮምን ዘለዎም ቆልዑ መጻወቲ ቦታ ምህናጽን ትምህርታዊ ኣቕሓ ምቕራብን።',
  },
  {
    id: 'abraha-bahter-2017',
    featured: true,
    yearStart: 2017,
    yearEnd: 2024,
    title: 'Deaf Children Support',
    titleTi: 'ደገፍ ጽሙማን ቆልዑ',
    partner: 'Abraha Bahter & Era',
    partnerTi: 'ኣብርሃ ባሕተርን Eraን',
    achievement:
      'Helped deaf children; provided walking sticks, blankets, TVs',
    achievementTi:
      'ንጽሙማን ቆልዑ ሓገዝ፤ በትሪ ምስጓም፡ ኮቦርታታትን ቲቪታትን ተቐሪቡ',
    description:
      'Long-term partnership with Abraha Bahter and Era to support deaf children with essential items including walking sticks, blankets, and televisions.',
    descriptionTi:
      'ምስ ኣብርሃ ባሕተርን Eraን ነዊሕ ግዜ ብምትሕብባር ንጽሙማን ቆልዑ በትሪ ምስጓም፡ ኮቦርታታትን ቲቪታትን ሓዊሱ ኣገደስቲ ኣቕሓ ምድጋፍ።',
  },
  {
    id: 'wheelchair-autism-2021',
    yearStart: 2021,
    title: 'Wheelchair Support for Children with Autism',
    titleTi: 'ንኣውቲዝም ዘለዎም ቆልዑ ደገፍ ዊልቸር',
    achievement: 'Wheelchair for autism kids during COVID (tin collection)',
    achievementTi: 'ኣብ እዋን ኮቪድ ንኣውቲዝም ቆልዑ ዊልቸር (ምእካብ ቆርቆሮ)',
    description:
      'Funded a specialised wheelchair for children with autism during the COVID-19 pandemic through community charity tin collections.',
    descriptionTi:
      'ኣብ እዋን ለበዳ ኮቪድ-19 ብምእካብ ናይ ግብረ-ሰናይ ቆርቆሮ ኣብ ኤርትራ ንኣውቲዝም ዘለዎም ቆልዑ ዊልቸር ተዓዲጉ።',
  },
  {
    id: 'boarding-school-2024',
    yearStart: 2024,
    title: 'Boarding School Support',
    titleTi: 'ደገፍ ናይ ቦርዲንግ ቤት ትምህርቲ',
    achievement: 'Purchased a washing machine and a printer',
    achievementTi: 'ማሽን ምሕጻብ ክዳንን ማሽን ምሕታምን ተዓዲጉ',
    description:
      'Provided essential equipment to a boarding school, including a washing machine and a printer to support daily operations.',
    descriptionTi:
      'ንቦርዲንግ ቤት ትምህርቲ ማሽን ምሕጻብ ክዳንን ማሽን ምሕታምን ሓዊሱ ኣገደስቲ መሳርሒታት ተቐሪቡ።',
  },
  {
    id: 'laptops-2025',
    featured: true,
    yearStart: 2025,
    title: 'Kids Support - Laptops',
    titleTi: 'ደገፍ ቆልዑ - ላፕቶፓት',
    achievement: 'Purchased 16 laptops for kids',
    achievementTi: 'ንቆልዑ 16 ላፕቶፕ ተዓዲጉ',
    description:
      'Purchased 16 laptops to support the education of children in Eritrea.',
    descriptionTi:
      'ንትምህርቲ ቆልዑ ኤርትራ ንምድጋፍ 16 ላፕቶፕ ተዓዲጉ።',
  },
  {
    id: 'laptops-2026',
    yearStart: 2026,
    title: 'Laptops for Blind & Visually Impaired Students',
    titleTi: 'ላፕቶፓት ንዓይነ ስዉራንን ድኹም ራእይ ዘለዎምን ተመሃሮ',
    achievement: 'Delivered 10 laptops for blind and visually impaired students',
    achievementTi: 'ንዓይነ ስዉራንን ድኹም ራእይ ዘለዎምን ተመሃሮ 10 ላፕቶፕ ተረኪቡ',
    description:
      'Delivered 10 laptops in August 2026 for blind and visually impaired students at the College of Business and Social Sciences in Asmara and the College of Education and Language Studies in Adi Keih, helping them read e-books, complete coursework and sit exams independently. This brings our laptop donations to 26 (16 in 2025 and 10 in 2026).',
    descriptionTi:
      'ኣብ ነሓሰ 2026 ኣብ ኮለጅ ቢዝነስን ማሕበራዊ ስነ-ፍልጠትን ኣስመራን ኮለጅ ትምህርትን ቋንቋታትን ዓዲ ቀይሕን ንዝመሃሩ ዓይነ ስዉራንን ድኹም ራእይ ዘለዎምን ተመሃሮ 10 ላፕቶፕ ተረኪቡ። እዚ ጠቕላላ ዝሃብናዮ ላፕቶፓት 26 ይገብሮ (16 ኣብ 2025ን 10 ኣብ 2026ን)።',
    thankYouLetters: [
      {
        url: '/letters/2026-college-acknowledgement.jpg',
        pdfUrl: '/letters/2026-college-acknowledgement.pdf',
        title: 'Thank-you letter from the College of Business and Social Sciences, Asmara',
        titleTi: 'ናይ ምስጋና ደብዳበ ካብ ኮለጅ ቢዝነስን ማሕበራዊ ስነ-ፍልጠትን ኣስመራ',
        type: 'image',
      },
      {
        url: '/letters/2026-abraha-bahta-acknowledgement.jpg',
        pdfUrl: '/letters/2026-abraha-bahta-acknowledgement.pdf',
        title: 'Thank-you letter from Abraha Bahta School for the Blind, Asmara',
        titleTi: 'ናይ ምስጋና ደብዳበ ካብ ቤት ትምህርቲ ዓይነስውራን ኣብርሃ ባህታ ኣስመራ',
        type: 'image',
      },
    ],
  },
];
