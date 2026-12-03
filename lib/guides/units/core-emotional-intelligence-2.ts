/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-emotional-intelligence-2",
  "kind": "core",
  "title": "Doing the right thing",
  "summary": "You will be able to explain what ethics is, act honestly, fairly and dependably at work, keep private things private, and think through a hard choice.",
  "area": "Emotional Intelligence",
  "cards": [
    {
      "title": "What ethics is",
      "text": "Ethics are the moral principles, the basic ideas of right and wrong, that guide how people act. Business ethics applies those ideas at work. Ethics and law are not the same thing. A law is a rule the government enforces. Ethics asks for more: an action can be legal and still be wrong, such as breaking a promise to a coworker. So ask two questions: is it legal, and is it right?",
      "codes": [
        "EI:123"
      ]
    },
    {
      "title": "Honest and fair",
      "text": "Honesty means telling the truth and not stealing or cheating. Integrity means sticking to your values even when nobody is watching. An honest worker gives correct change, reports only the hours worked, and admits mistakes. Fairness means treating people by the same rules, without playing favorites. A fair worker serves customers in the order they arrived and charges a friend the same price as a stranger.",
      "codes": [
        "EI:022",
        "EI:127"
      ]
    },
    {
      "title": "Someone people can count on",
      "text": "Being dependable means people can count on you. You show up on time for every shift and do what you said you would do. You finish tasks by the deadline, the time a task is due. If you cannot keep a promise, say so early. Ethical work habits mean giving honest work for your pay. That means no extra-long breaks, no taking company supplies home, and no claiming hours you did not work.",
      "codes": [
        "EI:021",
        "EI:004",
        "EI:077"
      ]
    },
    {
      "title": "Your choice, your result",
      "text": "Every decision has consequences, the results that follow from it. Before you act, ask what could happen to you, your coworkers, your customers and the business. Skipping a safety step saves a minute but could get someone hurt. Accountability means accepting responsibility for your choices and their results. When you make a mistake, admit it, tell your boss, fix what you can, and learn from it. Do not blame others.",
      "codes": [
        "EI:091",
        "EI:075"
      ]
    },
    {
      "title": "Not yours to share",
      "text": "Privacy is a person's right to keep personal matters to themselves. Respect it: do not read a coworker's messages, go through their things, or spread gossip, which is talk about other people's private lives. Confidentiality means keeping information secret when you are trusted with it. Businesses expect workers to protect customer records (saved information about customers), passwords and company plans. Share them only with people who are allowed to know.",
      "codes": [
        "EI:029",
        "EI:103"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "The free-latte problem at Tall Heron Coffee",
          "text": "Marco works at Tall Heron Coffee, a coffee cart. His best friend asks for a free latte. This is an ethical dilemma: a hard choice where two values, loyalty to a friend and honesty toward his employer, pull in opposite directions. No posted rule covers it, which is common at work. Marco stays calm, lists his options, and thinks about who each one affects. Giving away drinks is taking from the owner, so he pays for the latte himself."
        },
        "bma": {
          "title": "The free-printing problem at Thistlecombe Accounting",
          "text": "Marco works at Thistlecombe Accounting. His best friend asks him to print flyers free on the office printer. This is an ethical dilemma: a hard choice where two values, loyalty to a friend and honesty toward his employer, pull in opposite directions. No posted rule covers it, which is common at work. Marco stays calm, lists his options, and thinks about who each one affects. Free printing is taking from the owner, so he pays a copy shop himself."
        },
        "ent": {
          "title": "The free-donut problem at Mossgate Donuts",
          "text": "Jamal works the counter at Mossgate Donuts. His best friend asks for a free donut. This is an ethical dilemma: a hard choice where two values, loyalty to a friend and honesty toward his employer, pull in opposite directions. No posted rule covers it, which is common at work. Jamal stays calm, lists his options, and thinks about who each one affects. Giving away donuts is taking from the owner, so he pays for the donut himself."
        },
        "fin": {
          "title": "The copy-fee problem at Pennywhistle Tax Service",
          "text": "Omar works at Pennywhistle Tax Service, which charges a fee for printed copies. His best friend asks him to skip it. This is an ethical dilemma: a hard choice where two values, loyalty to a friend and honesty toward his employer, pull in opposite directions. No posted rule mentions friends, which is common at work. Omar stays calm, lists his options, and thinks about who each affects. Skipping the fee is taking from the owner, so he pays it himself."
        },
        "ht": {
          "title": "The free-pancakes problem at Tindle's Pancake House",
          "text": "Omar is a server at Tindle's Pancake House. His best friend asks for a free stack of pancakes. This is an ethical dilemma: a hard choice where two values, loyalty to a friend and honesty toward his employer, pull in opposite directions. No posted rule covers it, which is common at work. Omar stays calm, lists his options, and thinks about who each one affects. Giving away food is taking from the owner, so he pays for the pancakes himself."
        }
      },
      "codes": [
        "EI:124",
        "EI:125",
        "EI:092"
      ]
    },
    {
      "title": "Trust and setting the example",
      "text": "Trust is the belief that someone will be honest and do what they say. It builds slowly, each time your actions match your words, and one lie can break it quickly. Ethical leaders are honest and fair. A fair boss shares the good shifts, listens to both sides, and follows the same rules as everyone else. Workers watch what a leader does, not only what the leader says. A shift leader who skips steps teaches the team to skip them.",
      "codes": [
        "EI:128",
        "EI:131",
        "EI:132"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "ENTE-33",
      "answer": "Keeping promises"
    },
    {
      "promptId": "ENTE-33",
      "answer": "Admitting mistakes"
    },
    {
      "promptId": "BMAE-24",
      "answer": "Gossiping"
    },
    {
      "promptId": "BMAE-27",
      "answer": "Not blaming others"
    },
    {
      "promptId": "BMAE-37",
      "answer": "Cheating on a time card"
    },
    {
      "promptId": "EIB-03",
      "answer": "Customer personal information"
    },
    {
      "promptId": "EIB-04",
      "answer": "Is it legal?"
    },
    {
      "promptId": "EIB-06",
      "answer": "Not playing favorites"
    }
  ]
};
