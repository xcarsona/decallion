/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-customer-relations",
  "kind": "core",
  "title": "Keeping customers happy",
  "summary": "After this unit you can greet customers, answer their questions, explain a store rule, stay calm with an upset customer and handle a complaint step by step.",
  "area": "Customer Relations",
  "cards": [
    {
      "title": "Why customers come back",
      "text": "Customer relations is everything a business does to keep the people who buy from it happy. It matters because a happy customer comes back and tells friends, while an unhappy one may leave and write a bad review. Good service starts with how you think. Helping a customer is not an interruption to your job. It is the job. So stop what you are doing, give the person your full attention and keep the promises you make.",
      "codes": [
        "CR:003",
        "CR:004"
      ]
    },
    {
      "title": "Make a connection",
      "text": "The first few seconds set the mood. Greet each person right away. Smile, make eye contact and say hello or welcome. Use the customer's name if you know it. Then choose words that show you want to help, such as \"How can I help you?\", \"Happy to help\" and \"Thank you\". Your tone matters as much as your words. Tone is how your voice sounds. \"Sure\" said with a sigh still sounds like \"no\".",
      "codes": [
        "CR:029",
        "CR:005"
      ]
    },
    {
      "title": "Answers and store rules",
      "text": "Customers ask questions all day. Give a correct answer. If you do not know, be honest, say you will find out, then look it up or ask a coworker or a manager. Do not guess. A policy is a rule the business sets, such as how returns work. When a policy disappoints a customer, explain it in plain words and give the reason for it. Then say what you can do instead, such as an exchange or store credit.",
      "codes": [
        "CR:006",
        "CR:007"
      ]
    },
    {
      "title": "Every customer is different",
      "text": "Customers differ in age, language, culture and ability. Culture means the customs and beliefs a group of people shares. Good service adjusts to the person. Speak clearly, slow down a little, skip slang and be patient. If you and the customer do not share a language, get a coworker who speaks it or use a translation app. Learn to say the person's name correctly. Never assume what someone wants or can afford from how they look. Ask.",
      "codes": [
        "CR:019"
      ]
    },
    {
      "title": "When a customer is hard to please",
      "text": "Some customers are rude, angry or hard to satisfy. Stay calm. Take a deep breath and speak softly, because yelling back makes things worse. Do not take it personally. The person is usually upset about a problem, not about you. Let them finish without interrupting, show you understand, and say what you can do. Promise only what you can deliver. If the problem is more than you are allowed to fix, or you feel unsafe, get a manager.",
      "codes": [
        "CR:009"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "A complaint at Larkspur Lane Toys",
          "text": "A customer at Larkspur Lane Toys says the puzzle she bought is missing pieces. Dana, the clerk, follows the steps for handling a complaint. She listens without interrupting. She apologizes. She restates the problem to be sure she has it right: \"So the box was sealed, but some pieces were missing?\" She fixes it by trading the puzzle for a new one, which the store's return policy allows. She thanks the customer for telling her and invites her back."
        },
        "bma": {
          "title": "A complaint at Wexcombe Office Supply",
          "text": "A Wexcombe Office Supply customer says her case of printer paper is missing a pack. Jorge, the clerk, follows the steps for handling a complaint. He listens without interrupting. He apologizes. He restates the problem to be sure he has it right: \"So the case was sealed, but one pack was missing?\" He fixes it by trading the case for a full one, which the store's return policy allows. He thanks the customer for telling him and invites her back."
        },
        "ent": {
          "title": "A complaint at Kilnbrook Pottery",
          "text": "A customer at Kilnbrook Pottery says her new mug set is missing a mug. Eli, the clerk, follows the steps for handling a complaint. He listens without interrupting. He apologizes. He restates the problem to be sure he has it right: \"So the box was sealed, but one mug was missing?\" He fixes it by trading the set for a new one, which the shop's return policy allows. He thanks the customer for telling him and invites her back."
        },
        "fin": {
          "title": "A complaint at Pebblemoor Bank",
          "text": "A customer at Pebblemoor Bank says he was charged the same fee twice. Noor, the teller, follows the steps for handling a complaint. She listens without interrupting. She apologizes. She restates the problem to be sure she has it right: \"So the monthly fee shows up two times on this statement?\" She fixes it by refunding the extra fee, which this bank's policy lets a teller do. She thanks the customer for telling her and invites him back."
        },
        "ht": {
          "title": "A complaint at Finchgate Diner",
          "text": "A guest at Finchgate Diner says the soup she ordered arrived cold. Eli, the server, follows the steps for handling a complaint. He listens without interrupting. He apologizes. He restates the problem to be sure he has it right: \"So the soup was already cold when it reached your table?\" He fixes it by bringing a fresh, hot bowl, which the diner's policy allows. He thanks the guest for telling him and invites her back."
        }
      },
      "codes": [
        "CR:010"
      ]
    },
    {
      "title": "The promise behind the name",
      "text": "A brand promise is what a business tells customers they can expect every time, such as fast service, low prices or friendly help. Ads make the promise, but workers keep it or break it. To a customer, you are the business. A clean uniform, a friendly greeting and honest answers build a good reputation. A reputation is what people think and say about a business. One rude worker can damage it, in person or in an online review.",
      "codes": [
        "CR:001",
        "CR:002"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "HT-05",
      "answer": "Restate the complaint"
    },
    {
      "promptId": "MKTE-32",
      "answer": "Show you understand"
    },
    {
      "promptId": "MKTE-23",
      "answer": "Explain the policy"
    },
    {
      "promptId": "MKTE-32",
      "answer": "Do not take it personally"
    },
    {
      "promptId": "MKTE-22",
      "answer": "Greet them right away"
    },
    {
      "promptId": "FINE-25",
      "answer": "Speaking in a kind tone"
    },
    {
      "promptId": "ENTE-33",
      "answer": "Keeping promises"
    }
  ]
};
