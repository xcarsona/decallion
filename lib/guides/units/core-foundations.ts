/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-foundations",
  "kind": "core",
  "title": "How a business is set up and run",
  "summary": "After this unit you can explain how a business can be owned, what marketing, management and human resources do, and why to follow a law's purpose.",
  "cards": [
    {
      "title": "Follow the point of the law",
      "text": "Business laws exist to protect people, such as customers, workers and other businesses. Following the spirit of a law means doing what the law is meant to achieve, not only obeying its exact words. A loophole is a gap in the wording that lets someone obey the words while defeating the purpose. Suppose a rule says to list ingredients so people with allergies stay safe. Printing them too small to read misses the point. Ask what a rule is for.",
      "codes": [
        "BL:163"
      ]
    },
    {
      "title": "Who owns the business",
      "text": "A sole proprietorship is easy to start. Its one owner has full control and keeps all profits. That owner has unlimited liability: personal savings can be taken to pay business debts. In a partnership, two or more owners usually share the work, profits and debts. A corporation is legally separate from its owners, called stockholders. They have limited liability: they risk only their investment. An LLC, or limited liability company, also limits its owners' liability. Details vary by state.",
      "codes": [
        "BL:003"
      ]
    },
    {
      "title": "What marketing is",
      "text": "Marketing is everything a business does to learn what customers want, create it, promote it and get it to them at a price they will pay. It is much more than ads. Marketing matters because it connects people who make things with people who need them, even across the world. Fruit grown in one country can reach a grocery store in another. Marketing gives buyers choices and information, and it brings in the sales a business needs.",
      "codes": [
        "MK:001"
      ]
    },
    {
      "title": "The seven marketing functions",
      "text": "DECA groups marketing into seven functions. Marketing-information management is gathering facts about customers. Market planning is choosing which customers to aim at. Product/service management is deciding what to sell. Pricing is setting what to charge. Channel management is getting products to buyers. Promotion is telling people about the product. Selling is helping a customer decide to buy. Other textbooks and sites list financing and distribution in place of market planning and channel management.",
      "codes": [
        "MK:002"
      ]
    },
    {
      "title": "What managers do",
      "text": "Management is getting work done through other people and using resources well to reach a business's goals. Managers do four main things, called the functions of management. Planning is setting goals and deciding how to reach them. Organizing is arranging people, tasks and supplies. Leading is guiding and motivating workers. Controlling is checking results against the plan and fixing what is off. A shift leader who writes the schedule, coaches a new cashier and counts the register is managing.",
      "codes": [
        "SM:001"
      ]
    },
    {
      "title": "What human resources does",
      "text": "Human resources, or HR, is the part of a business that looks after its people. Human resources management means finding, keeping and supporting the workers a business needs. HR does recruiting, which is finding people to hire. It arranges training and handles compensation, which means pay, and benefits such as health insurance. It also works on health and safety and makes sure the business follows the laws about treating workers fairly. In a small business, the owner often does this.",
      "codes": [
        "HR:410"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "Leo's first day at Juniper Street Sports",
          "text": "On Leo's first day at Juniper Street Sports, his manager, Ms. Ortiz, greets him by name. Settling in a new worker is called onboarding. It starts with orientation on day one. She gives him a tour and introduces his coworkers. She hands him a name badge, his schedule and the employee handbook, a booklet of store rules. He fills out paperwork. Then she pairs him with Mia, an experienced worker. A good start helps Leo feel welcome and learn faster."
        },
        "bma": {
          "title": "Mei's first day at Birchlow Payroll Services",
          "text": "On Mei's first day at Birchlow Payroll Services, her supervisor, Mr. Daniels, greets her by name. Settling in a new worker is called onboarding. It starts with orientation on day one. He gives her a tour and introduces her coworkers. He hands her a name badge, her schedule and the employee handbook, a booklet of company rules. She fills out paperwork. Then he pairs her with Ruth, an experienced worker. A good start helps Mei feel welcome and learn faster."
        },
        "ent": {
          "title": "Mateo's first day at Barnswallow Bagels",
          "text": "On Mateo's first day at Barnswallow Bagels, the owner, Ms. Chen, greets him by name. Settling in a new worker is called onboarding. It starts with orientation on day one. She gives him a tour and introduces his coworkers. She hands him a name badge, his schedule and the employee handbook, a booklet of shop rules. He fills out paperwork. Then she pairs him with Ruth, an experienced worker. A good start helps Mateo feel welcome and learn faster."
        },
        "fin": {
          "title": "Sam's first day at Alderfen Insurance Agency",
          "text": "On Sam's first day at Alderfen Insurance Agency, his manager, Mr. Reyes, greets him by name. Settling in a new worker is called onboarding. It starts with orientation on day one. He gives Sam a tour and introduces his coworkers. He hands him a name badge, his schedule and the employee handbook, a booklet of office rules. Sam fills out paperwork. Then he pairs Sam with Tori, an experienced worker. A good start helps Sam feel welcome and learn faster."
        },
        "ht": {
          "title": "Sara's first day at Coralwick Resort",
          "text": "On Sara's first day at Coralwick Resort, her manager, Mr. Chen, greets her by name. Settling in a new worker is called onboarding. It starts with orientation on day one. He gives her a tour and introduces her coworkers. He hands her a name badge, her schedule and the employee handbook, a booklet of resort rules. She fills out paperwork. Then he pairs her with Diego, an experienced worker. A good start helps Sara feel welcome and learn faster."
        }
      },
      "codes": [
        "HR:360"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "ENT-01",
      "answer": "Sole proprietorship"
    },
    {
      "promptId": "FRN-09",
      "answer": "Unlimited liability"
    },
    {
      "promptId": "POB-10",
      "answer": "Limited liability"
    },
    {
      "promptId": "POB-02",
      "answer": "Channel management"
    },
    {
      "promptId": "POB-02",
      "answer": "Marketing-information management"
    },
    {
      "promptId": "BMA-01",
      "answer": "Controlling"
    },
    {
      "promptId": "HRM-07",
      "answer": "Onboarding"
    },
    {
      "promptId": "HRM-07",
      "answer": "Compensation"
    }
  ]
};
