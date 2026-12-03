/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "set-pen",
  "kind": "setting",
  "title": "Owner basics: costs, customers and cash",
  "summary": "After this unit you can explain what a business owner does and how customers, costs, price, profit, cash and risk decide whether a small business lasts.",
  "cards": [
    {
      "title": "What an owner is",
      "text": "An entrepreneur is a person who starts and runs their own business, taking on the risk in hope of a profit. Many are small business owners: think of a bakery, a barber shop, a lawn care service or a food truck. The good side is being your own boss, using your own idea and keeping the profit. The hard side is long hours, no steady paycheck and the chance of losing your own money, called financial risk.",
      "codes": [
        "PD:066"
      ]
    },
    {
      "title": "Know your customers",
      "text": "A business needs customers, the people who buy from it. An owner asks three questions. Who will buy? What problem do I solve for them? Why would they pick me over a bigger competitor? Small shops often win with friendly service, a spot closer to home or unique items. Finding the first customers can be cheap: hand out flyers, post on social media, put up a sign and ask happy customers to tell their friends. That is word of mouth.",
      "codes": []
    },
    {
      "title": "Two kinds of costs",
      "text": "A cost is money a business pays out. Startup costs are paid to get the business open. Examples are equipment, a license or permit, the first inventory (the goods you will sell) and a sign. Operating costs, also called expenses, come back again and again. Examples are rent, utilities such as electricity and water, payroll (the pay workers earn), supplies and insurance. The first payments for rent, insurance and supplies come before opening, so they count as startup costs too.",
      "codes": []
    },
    {
      "title": "Price, sales and profit",
      "text": "Sales, also called revenue, are the money customers pay you. For one product, multiply its price by the number you sell. Profit is what is left after you subtract your costs. If costs are higher than sales, you have a loss. When a cost goes up, an owner can raise the price, sell more, cut another cost or accept less profit. The break-even point is where sales exactly cover costs: no profit and no loss.",
      "codes": [
        "EC:010"
      ]
    },
    {
      "title": "Cash: money you can spend today",
      "text": "Cash is the money a business can spend right now, in the register and in the bank. Cash flow is cash coming in and going out. Profit and cash are not the same. Even a profitable shop runs out of cash if a big bill lands in a slow week. So owners keep a cash cushion. Startup money often comes from personal savings, friends and family, or a bank loan, which must be repaid with interest, a fee for borrowing.",
      "codes": []
    },
    {
      "title": "What can go wrong",
      "text": "Risk is the chance of a loss, and every business faces some. Sales can be slow. Equipment can break down. Bad weather can keep customers home. A supplier may fail to deliver, a new competitor may open, or cash may run short. An owner cannot remove every risk but can get ready: buy insurance, keep savings and line up a backup supplier. Check the numbers each week: sales, profit and cash. Problems caught early are easier to fix.",
      "codes": [
        "EC:011"
      ]
    },
    {
      "example": {
        "ent": {
          "title": "A week at Tidewick Dumplings",
          "text": "Nora owns Tidewick Dumplings, a food truck. Her startup costs were the truck, a grill and a permit, paid from savings and a bank loan. This week she sells 200 plates priced at 5 dollars, so sales are 1,000 dollars. On Friday the generator breaks, a risk she planned for, and her cash cushion pays for the repair right away. Operating costs for food, gas, her helper's pay and that repair come to 700 dollars. Her profit is 300 dollars."
        }
      },
      "codes": [
        "EC:010"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "ENT-07",
      "answer": "Being your own boss"
    },
    {
      "promptId": "ENT-08",
      "answer": "Financial risk"
    },
    {
      "promptId": "SUP-02",
      "answer": "Licenses and permits"
    },
    {
      "promptId": "SBM-05",
      "answer": "Payroll"
    },
    {
      "promptId": "SEN-01",
      "answer": "Backup supplier"
    },
    {
      "promptId": "ENT-02",
      "answer": "Personal savings"
    },
    {
      "promptId": "SBM-09",
      "answer": "Word of mouth"
    },
    {
      "promptId": "SBM-07",
      "answer": "Equipment breakdown"
    }
  ]
};
