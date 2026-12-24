// Where the forms live. These still use the current Wix site, so each needs a new address before launch.
export const forms = {
  'tongue-tie-guide': 'https://www.mindfulmyo-omt.com/tongue-tie-guide',
  'nasal-hygiene-guide': 'https://www.mindfulmyo-omt.com/nasal-hygiene-guide',
  referrals: 'https://www.mindfulmyo-omt.com/referrals',
};

// Client reviews. Add each one exactly as the client wrote it, with their written permission. The section appears once there is one.
//   { quote: 'Their words', name: 'First name or initials' }
export const reviews = [];

export const postMeta = {
  'why-women-experience-tmj-pain-more-often': { t: 'Why Women Experience TMJ Pain More Often', date: '2026-12-16T06:40:02.000Z', d: 'Jaw tight by day’s end? Learn why women feel TMJ pain more, how oral habits add tension, and how myofunctional therapy can help.', img: 'jaw', alt: 'A woman sitting on her bed, resting her cheek in her hand', imgs: [{ f: 'post-window', h: 667 }] },
  'can-myofunctional-therapy-help-with-snoring': { t: 'Can Myofunctional Therapy Help With Snoring?', date: '2026-11-23T21:23:19.000Z', d: 'Snoring keeping you up? Learn how tongue posture, breathing and sleep connect.', img: 'sleep', alt: 'A woman in gray pajamas sitting up in bed, looking out of the window', imgs: [{ hero: 1 }, { f: 'post-mug', h: 667 }] },
  'can-a-tongue-tie-affect-breathing': { t: 'Can a Tongue Tie Affect Breathing?', date: '2026-10-29T23:01:17.111Z', d: 'Snoring or waking tired? Learn how tongue tie, mouth breathing and myofunctional therapy may connect.', img: 'tongue-tie', alt: 'A woman in bed reaching for a glass of water on the nightstand', imgs: [{ hero: 1 }, { f: 'post-counter', h: 667 }] },
  'mouth-breathing-vs-nose-breathing-why-does-it-matter': { t: 'Mouth Breathing vs. Nose Breathing: Why Does It Matter?', date: '2026-09-26T00:19:22.000Z', d: 'Waking tired or with a dry mouth? Learn how mouth and nose breathing differ, and which signs to notice.', img: 'breathing', alt: 'A woman sitting on her bed with a hand at her throat, reaching for a glass of water', imgs: [{ f: 'post-jaw-touch', h: 667 }] },
  'is-your-toddler-a-mouth-breather-what-parents-should-watch-for': { t: 'Is Your Toddler a Mouth Breather? What Parents Should Watch For', date: '2026-08-25T13:57:50.000Z', d: 'Toddler mouth breathing worries you? Explore signs, nasal breathing and gentle therapy.', img: 'child', alt: 'A young child asleep on a pillow under a blanket', imgs: [{ hero: 1 }, { f: 'post-toddler', h: 667 }] },
};

export const books = [['Breath', 'James Nestor'], ['Tongue Tied', 'Richard Baxter'], ['Close Your Mouth', 'Patrick McKeown'], ['The Oxygen Advantage', 'Patrick McKeown'], ['Sleep Wrecked Kids', 'Sharon Moore'], ['Six-Foot Tiger, Three-Foot Cage', 'Dr. Felix Liao, DDS'], ['Jaws', 'Sandra Kahn and Paul R. Ehrlich'], ['The Dental Diet', 'Dr. Steven Lin'], ['The 8-Hour Sleep Paradox', 'Dr. Mark Burhenne'], ['Gasp', 'Dr. Michael Gelb and Dr. Howard Hindin'], ['Baby-Led Weaning', 'Gill Rapley, PhD, and Tracey Murkett']];

export const products = [['Myo Munchee', 'p-munchee', 427], ['VIO2 mouth tape', 'p-vio2', 380], ['REMplenish water bottle', 'p-remplenish', 320], ['Myospots', 'p-myospots', 304], ['DIGit Tape', 'p-digit', 503], ['Xlear nasal spray', 'p-xlear', 480], ['BoomBoom nasal sticks', 'p-boom', 452], ['SnoreLab app', 'p-snorelab', 498], ['Stomahesive skin barrier', 'p-stomahesive', 301], ['Control-It gel', 'p-control', 502], ['MyoTape', 'p-myotape', 411], ['Calm app', 'p-calm', 502], ['Neti pot', 'p-neti', 441], ['Breathe Right strips', 'p-breathe-right', 385], ['Oura Ring', 'p-oura', 481], ['Mute nasal dilators', 'p-mute', 401]];

const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
export const pageCopy = {
  services: [
    { id: 'evaluation', t: '1:1 evaluation', m: '1 hour, $159', lead: 'You leave knowing what Erin found and what to do next.', items: ['Review your health history, symptoms and main concerns', 'Check for tongue space and tongue restriction', 'Check how your facial muscles move', 'Learn how your symptoms relate to muscle function'] },
    { id: 'twelve', t: 'Comprehensive therapy', m: '12 sessions', lead: 'For people with more going on, including tongue tie.', items: ['Tongue tie, before and after a release', 'TMJ pain', 'Sleep apnea, EDS and other complex health conditions', 'Orthodontic expansion, or a need for more tongue space', 'Thumb sucking, nail biting and lip biting'] },
    { id: 'ten', t: '10-session therapy', m: '10 sessions', lead: 'For retraining specific patterns and habits.', items: ['Tongue thrust, at rest or when swallowing', 'Orthodontic patients with an open bite or expansion', 'Mouth breathing and congestion', 'Poor sleep', 'Thumb sucking, nail biting and lip biting'] },
    { id: 'additional', t: 'Additional sessions', m: 'As needed', lead: 'Extra support during or after a plan.', items: ['More time on habits, muscle strength or breathing techniques', 'Check-ins 6 months and 1 year after therapy', 'Exercise review and answers to new questions'] },
  ],
  // Erin's own text, lightly proofread.
  about: [
    `<p class="lead">I developed my passion for myofunctional therapy in 2019. I had been working as a hygienist for three years, after graduating from Eastern Washington University in 2016. I was at a crossroads with my career and looking for something new.</p>`,
    `<p>When I came across an article in RDH Magazine about myo, I decided to learn more about how this therapy could benefit my patients and their overall health. I found several mentors in this field who really shaped me and how I work with patients. It was amazing to see the changes and growth in my patients, and the benefit they experienced through therapy. I have loved sharing these wins with them and seeing how it affects their lives on a daily basis.</p><p>Myofunctional therapy has reignited my passion for my career and my own journey. I'm excited to continue to work with amazing patients who are dedicated to improving their whole-body health.</p>`,
    `<p>In my free time I enjoy traveling to new areas, near or far: new cultures, art, museums, native food and a new atmosphere. When I'm home, I enjoy similar experiences, always trying new events, food and areas in my hometown.</p>`,
    `<p>Spending time with friends and family, and dedicating time to working out and my health, are major priorities in my life. I love to connect with people. I believe we can all learn and grow from each other, and I look forward to growing together!</p>`,
  ],
  myo: { lead: 'Your facial muscles need training too. Myofunctional therapy builds awareness and strength, so better patterns become habits.', parts: [
    { t: 'What it is', html: `<p>Erin evaluates how your tongue and mouth work, creates a treatment plan, and refers you to other providers when that will help. Therapy works to:</p>${li(['Identify anatomical barriers to good tongue and mouth function', 'Create awareness of proper breathing, swallowing and resting patterns', 'Strengthen the muscles of the face through exercises'])}<p>If you have a tongue tie, therapy before and after a release is an important part of a good outcome.</p>` },
    { t: 'Symptoms it can help with', html: `<ul class="two">${['Not feeling rested after a night of sleep', 'Waking often during the night', 'Snoring', 'Waking to use the restroom', 'Head and neck pain', 'Migraines and headaches', 'Congestion', 'Grinding and clenching', 'Mouth breathing', 'TMJ pain'].map(x => `<li>${x}</li>`).join('')}</ul><p>These symptoms can have several causes, so talk with your doctor or dentist as well.</p>` },
    { t: 'Finding the barriers', html: `<p>We're all born with slightly different anatomy. Some people have physical structures that get in the way of normal breathing, chewing and swallowing, such as:</p>${li(['A deviated septum', 'Allergies', 'Enlarged tonsils or adenoids', 'A narrow palate (the roof of the mouth)', 'A tongue tie or lip tie'])}<p>Until these are identified and treated, strengthening and awareness work alone won't completely resolve symptoms.</p><p>Curious about tongue ties? <a href="@/tongue-tie-guide/">Get the free tongue tie guide</a>.</p>` },
    { t: 'Building awareness', html: `<p>Therapy helps you notice the simple patterns you repeat all day:</p>${li(['Breathing through your nose', 'Keeping your lips closed', 'Resting your tongue on the roof of your mouth', 'Swallowing correctly'])}<p>Once you can feel a pattern, you can change it. New connections between the brain and the facial and tongue muscles are what make relief last. It's one reason surgery alone may not lead to full recovery.</p>` },
    { t: 'Strengthening muscles', html: `<p>You'll do specific cheek, tongue and lip exercises, chosen for the weakness or compensation Erin sees when you move. Working on facial strength and tone can improve:</p>${li(['Tongue posture and function', 'Breathing and airway support', 'Swallowing', 'Facial symmetry', 'Jaw stability'])}` },
  ] },
  guides: {
    'tongue-tie-guide': { title: 'Do you have a tongue tie?', lead: 'A free step-by-step guide to help you check at home, and know when it is worth seeing a provider for a full evaluation.', items: ['Simple tests to check for restriction', 'How tongue ties can affect breathing, sleep and posture', 'When a consult or release may be needed'] },
    'nasal-hygiene-guide': { title: 'Breathe better through your nose', lead: 'A free guide to a simple, consistent nasal hygiene routine to help reduce congestion and mouth breathing.', items: ['Understanding the nose and anatomy barriers', 'A self check', 'What nasal hygiene is', 'Recommended products and how to use them', 'A nose-unblocking technique'] },
  },
  refer: ['TMJ pain', 'Snoring', 'Mouth breathing', 'Orthodontic relapse', 'Sleep-disordered breathing', 'Head or neck pain', 'Tongue thrust', 'Tongue tie', 'Clenching or grinding', 'Headaches', 'Digestive issues', 'Allergies'],
};
