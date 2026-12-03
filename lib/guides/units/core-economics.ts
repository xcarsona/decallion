/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-economics",
  "kind": "core",
  "title": "How money, prices and businesses work",
  "summary": "You will be able to explain scarcity, the resources behind every product, why prices move, and how profit, risk and competition shape what a business does.",
  "area": "Economics",
  "cards": [
    {
      "title": "You can't have everything",
      "text": "People's wants never end, but the resources to satisfy them are limited. That gap is called scarcity, and it forces everyone to choose. Economics is the study of how people make those choices. A need is something you must have to live, such as food, water and housing. A want is anything beyond that. What we choose between are goods, which you can touch, like a bike, and services, which someone does for you, like a haircut.",
      "codes": [
        "EC:001",
        "EC:002"
      ]
    },
    {
      "title": "What everything is made from",
      "text": "Every product is made from four kinds of resources, called the factors of production. Land means natural resources, such as water, wood and oil. Labor is the work people do. Capital here means the tools, machines and buildings used to make things, not a capital city. Entrepreneurship is the effort of the person who takes a risk and brings the other three together in a business. A bakery needs wheat, bakers, ovens and an owner with a plan.",
      "codes": [
        "EC:003"
      ]
    },
    {
      "title": "Five ways a business adds value",
      "text": "Utility here is not a power bill. It is the usefulness that makes a product worth paying for. Here are five kinds. Form utility is turning materials into a product, like flour into bread. Place utility is having it where you want it. Time utility is having it when you want it. Possession utility is making it easy to buy and own, such as by taking cards. Information utility is telling you about it, such as on a label.",
      "codes": [
        "EC:004"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "Hot days and rainy days at Blue Heron Smoothies",
          "text": "Demand is how much buyers are willing and able to buy at a price. Supply is how much sellers offer. At Blue Heron Smoothies, a hot Saturday brings more buyers than Dee has smoothies, so she can raise her price and still sell out. On a rainy Monday few people come, so she lowers it. A price is a signal: a high price tells sellers to offer more and buyers to buy less."
        },
        "bma": {
          "title": "Busy and slow weeks at Tolliver Meeting Rooms",
          "text": "Demand is how much buyers are willing and able to buy at a price. Supply is how much sellers offer. Tolliver Meeting Rooms rents rooms to companies by the day. In a busy week, more companies want rooms than Gus has, so he can raise his price and still fill them. In a slow week few companies call, so he lowers it. A price is a signal: a high price tells sellers to offer more and buyers to buy less."
        },
        "ent": {
          "title": "Busy days and rainy days at Thornfield Flowers",
          "text": "Demand is how much buyers are willing and able to buy at a price. Supply is how much sellers offer. At Thornfield Flowers, a flower cart, a sunny Saturday brings more buyers than Gus has bouquets, so he can raise his price and still sell out. On a rainy Monday few people come, so he lowers it. A price is a signal: a high price tells sellers to offer more and buyers to buy less."
        },
        "fin": {
          "title": "Busy and slow weeks at Quince Lane Tax Prep",
          "text": "Demand is how much buyers are willing and able to buy at a price. Supply is how much sellers offer. At Quince Lane Tax Prep, the week before the tax deadline brings more customers than Ada has appointments, so she can raise her price and still fill every one. On a slow summer Monday few people come, so she lowers it. A price is a signal: a high price tells sellers to offer more and buyers to buy less."
        },
        "ht": {
          "title": "Sunny weekends and rainy Mondays at Driftpine Motel",
          "text": "Demand is how much buyers are willing and able to buy at a price. Supply is how much sellers offer. At Driftpine Motel, near a beach, a sunny Saturday brings more travelers than Sam has rooms, so he can raise his price and still sell out. On a rainy Monday few people come, so he lowers it. A price is a signal: a high price tells sellers to offer more and buyers to buy less."
        }
      },
      "codes": [
        "EC:005",
        "EC:006"
      ]
    },
    {
      "title": "Who decides what gets made?",
      "text": "An economic system is the way a society decides what to make, how to make it and who gets it. In a traditional economy, custom decides. In a command economy, the government decides. In a market economy, buyers and sellers decide. Most countries, including the United States, have a mixed economy that blends these. Private enterprise means people may own property and businesses, choose what to sell, compete, and keep the profit.",
      "codes": [
        "EC:007",
        "EC:009"
      ]
    },
    {
      "title": "Profit, risk and rivals",
      "text": "Profit is the money left after a business pays its costs. It rises when sales go up or costs go down. Risk is the chance of a loss. Risks are often sorted as natural, like a fire, human, like theft, or economic, like a new competitor. A business can avoid a risk, reduce it, transfer it by buying insurance, or retain it, which means accept it. Competition, the contest between businesses for customers, pushes prices down and quality up.",
      "codes": [
        "EC:010",
        "EC:011",
        "EC:012"
      ]
    },
    {
      "title": "What business does for all of us",
      "text": "Businesses make the goods and services people need and want. They create jobs, and they pay taxes that help fund public schools, roads and police. Many also give back through donations, volunteering and recycling, which is called social responsibility. Inside a business, the work falls into a few main areas: marketing, finance and accounting, operations, human resources and management. In a small shop, one person may do them all.",
      "codes": [
        "EC:070",
        "EC:071"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "ECO-01",
      "answer": "Capital"
    },
    {
      "promptId": "ECO-01",
      "answer": "Entrepreneurship"
    },
    {
      "promptId": "POB-01",
      "answer": "Form utility"
    },
    {
      "promptId": "POB-01",
      "answer": "Possession utility"
    },
    {
      "promptId": "POB-03",
      "answer": "Transfer it with insurance"
    },
    {
      "promptId": "POB-03",
      "answer": "Retain it"
    },
    {
      "promptId": "ECO-08",
      "answer": "Private property"
    },
    {
      "promptId": "ECO-08",
      "answer": "Profit motive"
    }
  ]
};
