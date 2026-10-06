// Department content mirrors the live site (ijmc.ae).
export const departmentCategories = [
  { key: 'dental', label: 'Dental Care' },
  { key: 'aesthetics', label: 'Aesthetics & Skin' },
  { key: 'wellness', label: 'Wellness' },
]

export const departments = [
  {
    slug: 'dentistry',
    name: 'Dentistry',
    category: 'dental',
    image: '/images/ijmc/departments/dentistry.webp',
    summary: 'Dental treatments designed to keep your teeth and gums healthy for life.',
    intro: [
      'Dental treatments designed to keep your teeth and gums healthy for life. Our mission is to provide gentle, effective, and preventive care that helps every patient maintain a confident, beautiful smile.',
      'Our experienced dentists perform routine check-ups and professional teeth cleaning to remove plaque, tartar, and stains, ensuring your mouth stays fresh and healthy. We also provide high-quality tooth-colored fillings to restore decayed or damaged teeth and advanced root canal treatments to save infected teeth with precision and comfort. When necessary, we carry out safe and gentle tooth extractions to prevent further dental complications.',
    ],
    treatmentsTitle: 'Dental Department Overview',
    treatmentsIntro:
      'Our Dental Department offers a fully integrated, high-end treatment experience that combines advanced technology, premium care, and exceptional precision.',
    treatments: [
      {
        name: 'Oral Surgery & Dental Implants',
        text: 'Rediscover your confidence with state-of-the-art dental implant solutions that restore function, aesthetics, and natural-looking smiles.',
      },
      {
        name: 'Children’s Dental Care',
        text: 'Your child’s smile deserves the gentlest, safest, and most attentive dental care designed to support healthy growth and long-term oral health.',
      },
      {
        name: 'Cosmetic Dentistry',
        text: 'Your smile is your signature — enhance it with advanced cosmetic treatments that improve shape, color, and overall aesthetics.',
      },
      {
        name: 'Orthodontic Treatment',
        text: 'Achieve a beautifully aligned smile with modern orthodontic solutions designed for comfort, precision, and long-lasting results.',
      },
    ],
    listTitle: 'General Dentistry',
    list: ['Dental Fillings', 'Root Canal Treatment', 'Tooth Extraction', 'Gum Treatment', 'Crowns & Bridges', 'Polishing & Scaling'],
    doctor: 'dr-fatima-anjam',
    faqs: [],
  },
  {
    slug: 'orthodontics',
    name: 'Orthodontics',
    category: 'dental',
    image: '/images/ijmc/departments/orthodontics.webp',
    summary: 'Correct misaligned teeth, bite problems, and jaw irregularities with braces and clear aligners.',
    intro: [
      'Our orthodontic treatments are designed to correct misaligned teeth, bite problems, and jaw irregularities — helping patients achieve both aesthetic and functional harmony.',
      'Our team of experienced orthodontists uses the latest techniques and technologies to create personalized treatment plans for children, teenagers, and adults. We offer a wide range of options, including traditional metal braces, clear ceramic braces, and modern invisible aligners that discreetly and comfortably move teeth into their proper positions.',
      'Beyond enhancing your smile’s appearance, orthodontic care also improves chewing, speech, and long-term dental health by making teeth easier to clean and reducing wear on tooth surfaces.',
    ],
    treatmentsTitle: 'The Goal Is to Improve',
    treatments: [
      { name: 'Teeth Alignment', text: 'Straightening crooked or crowded teeth.' },
      { name: 'Bite Function', text: 'Fixing overbites, underbites, crossbites, and open bites.' },
      { name: 'Oral Health', text: 'Making teeth easier to clean and maintain.' },
      { name: 'Aesthetics', text: 'Enhancing your smile and facial appearance.' },
    ],
    listTitle: 'Orthodontic Treatments Include',
    list: ['Braces (metal, ceramic, or lingual)', 'Clear aligners (like Invisalign)', 'Retainers to maintain results after treatment'],
    doctor: 'dr-haneen-anabtawi',
    faqs: [
      {
        question: 'Is orthodontic treatment painful?',
        answer: 'Some mild discomfort is normal, especially after adjustments, but it is manageable and usually temporary.',
      },
      {
        question: 'Can adults get orthodontic treatment?',
        answer: 'Yes! Orthodontic treatment is effective at any age as long as the gums and teeth are healthy.',
      },
    ],
  },
  {
    slug: 'veneers',
    name: 'Veneers',
    category: 'dental',
    image: '/images/ijmc/departments/veneers.webp',
    summary: 'Porcelain and composite veneers that improve the color, shape, and alignment of your smile.',
    intro: [
      'Transform your smile with our high-quality porcelain or composite veneers. Veneers are thin, custom-made shells that cover the front surface of your teeth to improve color, shape, and alignment.',
      'Whether you want to correct discoloration, close gaps, repair chipped or worn teeth, or achieve a more symmetrical smile, veneers provide a durable and aesthetic result. Our experienced dental specialists ensure a precise fit and a radiant finish that blends seamlessly with your natural teeth.',
    ],
    treatments: [],
    listTitle: 'Veneers Can Correct',
    list: ['Discolored or stained teeth', 'Chipped or broken teeth', 'Small gaps between teeth', 'Uneven or worn-down teeth'],
    doctor: 'dr-rawan-qabbani',
    faqs: [
      {
        question: 'Is the veneer procedure painful?',
        answer:
          'The process is generally comfortable. A small amount of enamel is gently removed under local anesthesia, and most patients experience little to no discomfort during or after the procedure.',
      },
      {
        question: 'Do veneers damage natural teeth?',
        answer:
          'No — when placed correctly by a qualified dentist, veneers do not harm your natural teeth. Only a thin layer of enamel is removed to ensure proper fit and bonding.',
      },
      {
        question: 'Who is a good candidate for veneers?',
        answer:
          'Veneers are ideal for patients with healthy teeth and gums who want to improve their smile’s color, shape, or alignment without undergoing extensive orthodontic treatment.',
      },
    ],
  },
  {
    slug: 'childrens-teeth',
    name: 'Children’s Dentistry',
    category: 'dental',
    image: '/images/ijmc/departments/childrens-teeth.webp',
    summary: 'Gentle, specialised dental care that supports healthy teeth from an early age.',
    intro: [
      'Our child dental treatments are designed to support healthy teeth, proper bite development, and overall oral well-being from an early age. Our experienced pediatric dental team provides gentle, specialized care tailored to children’s unique needs, using advanced techniques and modern technology to ensure a comfortable experience.',
      'We offer a wide range of child-focused services, including preventive care, dental cleanings, fillings, fluoride treatments, sealants, and early guidance for proper jaw and tooth development.',
    ],
    treatmentsTitle: 'What a Child Dentist Focuses On',
    treatments: [
      { name: 'Preventive Care', text: 'Check-ups, cleanings, fluoride treatments, and sealants.' },
      { name: 'Growth Monitoring', text: 'Ensuring teeth and jaws develop correctly.' },
      { name: 'Cavity Treatment', text: 'Fillings, crowns, and other restorations.' },
      { name: 'Behavior Management', text: 'Making dental visits comfortable and stress-free for kids.' },
      { name: 'Early Orthodontic Evaluation', text: 'Identifying misalignment or bite issues early.' },
      { name: 'Education', text: 'Teaching proper brushing, flossing, and oral habits.' },
    ],
    list: [],
    doctor: 'dr-karim-hossam',
    faqs: [],
  },
  {
    slug: 'cosmetology-skin-care',
    name: 'Cosmetology & Skin Care',
    category: 'aesthetics',
    image: '/images/ijmc/departments/cosmetology.webp',
    summary: 'Medical-grade skincare and aesthetic treatments for healthy, radiant, youthful skin.',
    intro: [
      'Our Cosmetology & Skin Care department is dedicated to enhancing your natural beauty through advanced treatments, personalized care, and clinically proven technologies. We combine medical-grade skincare with aesthetic expertise to help you achieve healthy, radiant, and youthful-looking skin.',
    ],
    treatmentsTitle: 'Our Treatments',
    treatments: [
      { name: 'Mesotherapy', text: 'Nutrient-rich microinjections that deeply hydrate, brighten, and rejuvenate the skin with minimal downtime.' },
      { name: 'Hair & Face Stem Cell Therapy', text: 'Advanced stem cell formulas to revive the skin and stimulate natural hair regrowth.' },
      { name: 'PRP for Hair', text: 'Uses your own platelet-rich plasma to stimulate new hair growth and strengthen follicles.' },
      { name: 'Botox', text: 'Smoothens wrinkles and expression lines for a refreshed appearance.', note: 'Dysport, Allergan, Nabota' },
      { name: 'Fillers', text: 'Adds volume, enhances contours, and restores youthful facial balance.', note: 'Skin Fill, Teosyal, Phillex' },
      { name: 'Skin Boosters', text: 'Deep hydration that improves elasticity and boosts skin glow from within.', note: 'DNA Salmon, Jalupro, Profhilo, Cytocare' },
      { name: 'Skin Treatments', text: 'Professional solutions for acne, pigmentation, scars, and uneven texture.' },
      { name: 'Derma Pen', text: 'Stimulates collagen to reduce wrinkles, acne scars, and enlarged pores.' },
      { name: 'Facial PRP', text: 'Platelet-rich plasma that rejuvenates the skin and enhances natural healing.' },
    ],
    list: [],
    doctor: 'dr-raghad-al-sabbagh',
    faqs: [
      {
        question: 'What is cosmetology and skin care?',
        answer:
          'Cosmetology focuses on improving appearance through professional treatments, while skin care addresses health, texture, and overall condition of your skin.',
      },
      {
        question: 'How do I know which treatment is right for me?',
        answer: 'Our specialists assess your skin type, concerns, and goals to recommend personalized treatments for optimal results.',
      },
      {
        question: 'Can cosmetology treatments help with acne or scars?',
        answer:
          'Absolutely. We offer treatments for acne management, scar reduction, and pigmentation correction using modern technologies and professional-grade products.',
      },
    ],
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    category: 'aesthetics',
    image: '/images/ijmc/departments/dermatology.webp',
    summary: 'Hair and skin treatments including PRP, stem cell therapy, Botox, fillers, and skin boosters.',
    intro: [
      'Our Dermatology Department offers advanced hair and skin treatments that restore health, radiance, and confidence — each planned around your skin type and goals.',
    ],
    treatmentsTitle: 'Our Treatments',
    treatments: [
      { name: 'Mesotherapy', text: 'Nutrient-rich microinjections that deeply hydrate, brighten, and rejuvenate the skin.' },
      { name: 'Hair & Face Stem Cell Therapy', text: 'Revitalizes skin cells, boosts collagen, and stimulates natural hair regrowth.' },
      { name: 'PRP for Hair', text: 'Reduces hair loss, improves density, and restores hair quality naturally.' },
      { name: 'Botox', text: 'Targets forehead lines, crow’s feet, frown lines, and more for natural-looking results.', note: 'Dysport, Allergan, Nabota' },
      { name: 'Fillers', text: 'Perfect for lips, cheeks, jawline, under-eyes, and overall facial sculpting.', note: 'Skin Fill, Teosyal, Phillex' },
      { name: 'Skin Boosters', text: 'Ideal for dull, tired, or dehydrated skin that needs long-lasting radiance.', note: 'DNA Salmon, Jalupro, Profhilo, Cytocare' },
      { name: 'Skin Treatments', text: 'Targets acne, pigmentation, scars, and uneven texture to restore clarity and smoothness.' },
    ],
    list: [],
    doctor: 'dr-raghad-al-sabbagh',
    faqs: [
      { question: 'What does stem cell therapy do?', answer: 'It revitalizes skin cells and stimulates natural hair regrowth.' },
      { question: 'What is PRP Hair Treatment?', answer: 'It uses your own platelet-rich plasma to boost hair growth and strengthen follicles.' },
      { question: 'What does Botox treat?', answer: 'Forehead lines, frown lines, crow’s feet, and expression wrinkles.' },
    ],
  },
  {
    slug: 'laser',
    name: 'Laser',
    category: 'aesthetics',
    image: '/images/ijmc/departments/laser.webp',
    summary: 'Safe, effective laser treatments for hair removal, tattoo removal, and skin rejuvenation.',
    intro: [
      'At our clinic, we combine medical expertise with advanced laser technology to deliver safe, effective, and personalized laser treatments for both therapeutic and cosmetic purposes. Each procedure is performed under professional supervision to ensure the highest standards of care and visible, lasting results.',
      'Whether you seek medical correction or aesthetic enhancement, our tailored laser solutions help you achieve clearer, smoother, and healthier skin — with minimal discomfort and downtime.',
    ],
    treatmentsTitle: 'Our Laser Services',
    treatments: [
      { name: 'Hair Removal', text: 'Safe, precise, and permanent laser hair removal for all body areas with advanced Candela technology.' },
      { name: 'Tattoo Removal', text: 'Remove unwanted tattoos safely using Q-Switch laser technology. Effective for all ink colors and skin types.' },
      { name: 'Soft Light', text: 'Gentle bleaching treatment for fine body hair for natural, even-toned results.' },
      { name: 'Carbon Laser', text: 'Deep carbon peel that removes impurities and improves texture, clarity, and radiance.' },
    ],
    list: [],
    doctor: 'dr-raghad-al-sabbagh',
    faqs: [
      {
        question: 'How many sessions will I need?',
        answer:
          'The number of sessions depends on your treatment goals and skin condition. Some results appear after the first session, but optimal outcomes usually require 3–6 treatments spaced a few weeks apart.',
      },
      {
        question: 'What should I do before and after a laser session?',
        answer:
          'Avoid sun exposure, tanning, or harsh skincare products for a few days before and after treatment. Always apply sunscreen and follow your doctor’s post-care instructions to maintain results.',
      },
    ],
  },
  {
    slug: 'cupping',
    name: 'Cupping Therapy',
    category: 'wellness',
    image: '/images/ijmc/departments/cupping.webp',
    summary: 'Traditional cupping that improves circulation, relieves pain, and supports natural healing.',
    intro: [
      'At IJ Medical Center, our cupping therapy services are designed to promote wellness, relieve pain, and enhance overall health. Cupping is an ancient therapeutic practice that improves blood circulation, reduces muscle tension, and supports the body’s natural healing processes.',
      'Our experienced practitioners ensure safe, hygienic, and effective treatments tailored to each patient’s needs, promoting relaxation, rejuvenation, and long-term health benefits.',
    ],
    treatmentsTitle: 'Types of Cupping',
    treatments: [
      { name: 'Preventive Cupping', text: 'Supports overall wellness, detoxification, and immune system balance.' },
      { name: 'Therapeutic Cupping', text: 'Helps relieve chronic pain, stiffness, and inflammation.' },
      { name: 'Sports Cupping', text: 'Enhances muscle recovery and performance for athletes.' },
      { name: 'Cosmetic Cupping', text: 'Stimulates skin and circulation to improve appearance and reduce cellulite.' },
    ],
    list: [],
    doctor: 't-iman-essam',
    faqs: [
      {
        question: 'What are the benefits of cupping?',
        answer: 'Cupping helps relieve muscle pain, reduce inflammation, improve blood flow, ease stress, and support overall relaxation and wellness.',
      },
      {
        question: 'Why do cupping marks appear?',
        answer: 'The circular marks are caused by increased blood flow and are not bruises. They usually fade within 3–7 days, depending on the person.',
      },
      {
        question: 'Is cupping safe?',
        answer: 'Yes, cupping is safe when performed by trained professionals. It has minimal side effects and is suitable for most people.',
      },
    ],
  },
  {
    slug: 'massage',
    name: 'Massage',
    category: 'wellness',
    image: '/images/ijmc/departments/massage.webp',
    summary: 'Relaxing and therapeutic massage for stress relief, recovery, and full-body wellness.',
    intro: [
      'Experience complete relaxation and holistic wellness with our specialized massage therapies. From gentle Swedish massage to hot stone therapy and foot reflexology, our treatments calm the mind, ease muscle tension, and improve circulation.',
    ],
    treatmentsTitle: 'Relaxation Therapies',
    treatments: [
      { name: 'Relaxing Massage – Swedish', text: 'A gentle full-body massage that reduces stress, relaxes muscles, and improves circulation.' },
      { name: 'Hot Stone Massage', text: 'Warm stones ease deep muscle tension and promote deep relaxation.' },
      { name: 'Dry Cupping', text: 'Suction cups boost circulation, release tension, and support natural detoxification.' },
      { name: 'Foot Reflexology', text: 'Pressure points on the feet are stimulated to enhance overall health and relaxation.' },
    ],
    listTitle: 'Manual Therapy',
    list: [
      'Trigger Point Release',
      'Deep Tissue Massage',
      'Myofascial Therapy',
      'Sports Massage',
      'Manual Lymphatic Drainage',
      'Pelvic Floor Therapy',
      'Geriatric Massage',
      'Children Massage',
      'Pregnancy Massage – Pre & Post Natal',
      'TMJ / TMD Massage',
    ],
    faqs: [
      {
        question: 'Is Deep Tissue Massage painful?',
        answer: 'You may feel firm pressure, but it shouldn’t be painful. Communicate with the therapist to adjust intensity.',
      },
      {
        question: 'Is Sports Massage only for athletes?',
        answer: 'No. It benefits anyone with muscle soreness, stiffness, or an active lifestyle.',
      },
      {
        question: 'Is Pregnancy Massage safe?',
        answer: 'Yes, when performed by trained therapists. It relieves back pain, swelling, and fatigue safely during and after pregnancy.',
      },
    ],
  },
  {
    slug: 'spa',
    name: 'Spa',
    category: 'wellness',
    image: '/images/ijmc/departments/spa.webp',
    summary: 'Hair spa rituals and HydraFacial treatments for healthy hair and glowing skin.',
    intro: [
      'Our spa combines nourishing hair rituals with advanced facial treatments to restore shine, hydration, and a healthy glow — in a calm, relaxing setting.',
    ],
    treatmentsTitle: 'Hair Spa',
    treatments: [
      { name: 'Hair Spa', text: 'Deeply hydrates and strengthens the hair while improving overall scalp health.' },
      { name: 'Korean Hair Spa', text: 'Korean head spa paired with a rejuvenating facial for scalp detox and relaxation.' },
      { name: 'Herbal Hair Spa', text: 'Herbal scalp massage and cleansing that boosts growth and controls dandruff.' },
      { name: 'Rejuvena Hair Spa', text: 'Nutrient-rich serums that strengthen roots and reduce breakage.' },
      { name: 'Caviar Hair Spa', text: 'Caviar extracts for intense hydration, elasticity, and a silky-smooth finish.' },
    ],
    listTitle: 'Face Spa',
    list: [
      'Facial Spa',
      'Korean HydraFacial',
      'Caviar HydraFacial',
      'Facial Lifting Massage',
      'Basic HydraFacial (30 minutes)',
      'Lymphatic Facial Massage',
      'HydraFacial Enzymatic',
      'HydraFacial OxyGeneo',
    ],
    faqs: [
      {
        question: 'What is a Facial Lifting Massage?',
        answer:
          'A natural, non-invasive technique that sculpts and tones facial muscles. It enhances firmness, reduces tension, boosts circulation, and gives the face a lifted, youthful appearance.',
      },
      {
        question: 'What is a Basic HydraFacial?',
        answer: 'A 30-minute treatment combining deep cleansing, exfoliation, and hydration. It delivers an immediate glow and is perfect for regular skin maintenance.',
      },
      {
        question: 'What does a Lymphatic Facial Massage do?',
        answer: 'It gently stimulates the lymphatic system to remove toxins, reduce puffiness, improve circulation, and create a more sculpted, radiant complexion.',
      },
    ],
  },
]

export const getDepartment = (slug) => departments.find((department) => department.slug === slug)
