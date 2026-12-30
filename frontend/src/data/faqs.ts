export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    id: "seasons",
    question: "When is the best time to visit Nepal?",
    answer:
      "October and November bring the clearest mountain views. March to May is warmer, with rhododendrons in bloom on the middle hills. June to September is monsoon season, when trails are wet and leeches are out, though Upper Mustang stays fairly dry. Winter is cold up high but lovely in Chitwan and Pokhara.",
  },
  {
    id: "altitude",
    question: "How should I prepare for altitude?",
    answer:
      "Go slowly. Above 3,000 metres, raise your sleeping altitude by no more than about 500 metres a night and take a rest day every three or four days. Everest Base Camp is at 5,364 metres, so never rush the itinerary. If symptoms get worse, go down. Talk to your doctor before you travel.",
  },
  {
    id: "permits",
    question: "What visas and permits do I need?",
    answer:
      "Most nationalities can get a tourist visa on arrival at Kathmandu airport. Treks in the Everest and Annapurna regions also need conservation or national park permits, and some areas need a licensed guide. Rules and fees change, so check the current ones before you book flights.",
  },
  {
    id: "fitness",
    question: "How fit do I need to be for a trek?",
    answer:
      "For most treks you need steady legs rather than climbing skills. Expect five to seven hours of walking a day, often uphill. Start training two or three months ahead with long walks, stairs and a loaded daypack. If that sounds like too much, the Kathmandu, Pokhara and Chitwan tours need no training at all.",
  },
  {
    id: "insurance",
    question: "Do I need travel insurance?",
    answer:
      "Yes, and for treks it matters even more. Make sure your policy covers trekking up to the highest point of your route and includes helicopter evacuation. Many standard policies stop at 3,000 or 4,000 metres, so read that line carefully.",
  },
];
