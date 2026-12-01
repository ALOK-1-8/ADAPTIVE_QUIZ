const make = (category, rows) => Object.fromEntries(Object.entries(rows).map(([difficulty, questions]) => [
  difficulty,
  questions.map(([question, correct_answer, ...incorrect_answers]) => ({
    category,
    type: 'multiple',
    difficulty,
    question,
    correct_answer,
    incorrect_answers,
  })),
]));

// Small bundled set keeps the quiz playable when the external trivia API is unavailable.
export const OFFLINE_QUESTIONS = {
  18: make('Computers', {
    easy: [
      ['What does CPU stand for?', 'Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility'],
      ['Which language is used to structure a web page?', 'HTML', 'SQL', 'Bash'],
      ['Which device is commonly used to move a pointer on screen?', 'Mouse', 'Router', 'Microphone'],
    ],
    medium: [
      ['Which data structure follows the last in, first out rule?', 'Stack', 'Queue', 'Tree'],
      ['What does HTTP primarily define?', 'Rules for transferring web resources', 'A database query language', 'A graphics file format'],
      ['Which part of a computer temporarily stores data for active programs?', 'RAM', 'SSD', 'Power supply'],
    ],
    hard: [
      ['What is the time complexity of binary search on a sorted array?', 'O(log n)', 'O(n)', 'O(n log n)'],
      ['Which protocol provides reliable, ordered delivery over IP?', 'TCP', 'UDP', 'ICMP'],
      ['In relational databases, what does a foreign key reference?', 'A key in another or the same table', 'A server hostname', 'A column compression format'],
    ],
  }),
  21: make('Sports', {
    easy: [
      ['How many players from one team are on the field in association football?', '11', '9', '12'],
      ['In which sport is a shuttlecock used?', 'Badminton', 'Squash', 'Table tennis'],
      ['How many rings appear on the Olympic flag?', '5', '4', '6'],
    ],
    medium: [
      ['How many points is a successful free throw worth in basketball?', '1', '2', '3'],
      ['What is the length of a marathon?', '42.195 km', '40 km', '45 km'],
      ['In tennis, what score comes after deuce when a player wins one point?', 'Advantage', 'Love', 'Set point'],
    ],
    hard: [
      ['In cricket, how many legal deliveries are in a standard over?', '6', '5', '8'],
      ['Which Grand Slam tennis tournament is played on clay?', 'French Open', 'Wimbledon', 'US Open'],
      ['How many events make up a decathlon?', '10', '8', '12'],
    ],
  }),
  23: make('History', {
    easy: [
      ['Which ancient civilization built the pyramids at Giza?', 'Ancient Egyptians', 'Romans', 'Persians'],
      ['Who was the first president of the United States?', 'George Washington', 'John Adams', 'Thomas Jefferson'],
      ['The Renaissance began in which present-day country?', 'Italy', 'France', 'Germany'],
    ],
    medium: [
      ['In what year did the Berlin Wall fall?', '1989', '1987', '1991'],
      ['Which empire was ruled by Mansa Musa in the 14th century?', 'Mali Empire', 'Ottoman Empire', 'Mughal Empire'],
      ['The Magna Carta was sealed in which year?', '1215', '1066', '1315'],
    ],
    hard: [
      ['Which treaty formally ended the Thirty Years’ War in 1648?', 'Peace of Westphalia', 'Treaty of Utrecht', 'Peace of Augsburg'],
      ['Who was the Byzantine emperor during the Nika riots?', 'Justinian I', 'Basil II', 'Heraclius'],
      ['Which dynasty immediately preceded the Ming dynasty in China?', 'Yuan dynasty', 'Qing dynasty', 'Tang dynasty'],
    ],
  }),
  17: make('Science', {
    easy: [
      ['Which planet is known as the Red Planet?', 'Mars', 'Venus', 'Jupiter'],
      ['What gas do plants absorb from the atmosphere during photosynthesis?', 'Carbon dioxide', 'Oxygen', 'Nitrogen'],
      ['What is the chemical symbol for water?', 'H₂O', 'CO₂', 'NaCl'],
    ],
    medium: [
      ['What is the approximate speed of light in a vacuum?', '300,000 km/s', '30,000 km/s', '3,000 km/s'],
      ['Which cell structure contains most of a eukaryotic cell’s DNA?', 'Nucleus', 'Ribosome', 'Golgi apparatus'],
      ['What is the pH of a neutral solution at room temperature?', '7', '0', '14'],
    ],
    hard: [
      ['What is the SI unit of electric capacitance?', 'Farad', 'Henry', 'Tesla'],
      ['Which enzyme unwinds DNA during replication?', 'Helicase', 'Ligase', 'Amylase'],
      ['What is the approximate Chandrasekhar limit for a white dwarf?', '1.4 solar masses', '0.4 solar masses', '4 solar masses'],
    ],
  }),
};
