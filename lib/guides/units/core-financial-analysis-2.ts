/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-financial-analysis-2",
  "kind": "core",
  "title": "Money basics: borrowing, protecting and planning ahead",
  "summary": "You will be able to explain what borrowing costs, use credit carefully, protect your identity, plan for big goals, and say what accounting and finance do in a business.",
  "area": "Financial Analysis",
  "cards": [
    {
      "example": {
        "mkt": {
          "title": "A laptop on credit at Larkspur Electronics",
          "text": "Credit means getting something now and paying for it later. It lets people buy costly things, such as a car, before they have saved the full price. Leo buys a 600 dollar laptop on credit at a shop called Larkspur Electronics. He pays in monthly payments for a year. With interest, the fee a lender charges for a loan, his payments add up to 660 dollars. The extra 60 dollars is his cost of borrowing."
        },
        "bma": {
          "title": "A laptop on credit at Dunmoor Computers",
          "text": "Credit means getting something now and paying for it later. It lets people buy costly things, such as a car, before they have saved the full price. Tessa, a new office assistant, buys a 600 dollar laptop on credit at a shop called Dunmoor Computers. She pays in monthly payments for a year. With interest, the fee a lender charges for a loan, her payments add up to 660 dollars. The extra 60 dollars is her cost of borrowing."
        },
        "ent": {
          "title": "A mower on credit at Greywether Yard Supply",
          "text": "Credit means getting something now and paying for it later. It lets people buy costly things, such as a car, before they have saved the full price. Tessa, who mows lawns, buys an 800 dollar mower on credit at a shop called Greywether Yard Supply. She pays in monthly payments for a year. With interest, the fee a lender charges for a loan, her payments add up to 880 dollars. The extra 80 dollars is her cost of borrowing."
        },
        "fin": {
          "title": "A scooter loan at Marrowick Credit Union",
          "text": "Credit means getting something now and paying for it later. It lets people buy costly things, such as a car, before they have saved the full price. Tessa borrows 800 dollars from Marrowick Credit Union to buy a used scooter. She repays the loan in monthly payments for a year. With interest, the fee a lender charges for a loan, her payments add up to 880 dollars. The extra 80 dollars is her cost of borrowing."
        },
        "ht": {
          "title": "A new washer on credit at Windlow Inn",
          "text": "Credit means getting something now and paying for it later. It lets people buy costly things, such as a car, before they have saved the full price. Tessa owns Windlow Inn, a bed-and-breakfast. Its washing machine breaks, so she buys a 600 dollar washer on credit. She pays in monthly payments for a year. With interest, the fee a lender charges for a loan, her payments add up to 660 dollars. The extra 60 dollars is her cost of borrowing."
        }
      },
      "codes": [
        "FI:002",
        "FI:782"
      ]
    },
    {
      "title": "Use credit without sinking",
      "text": "Borrow only what you can pay back. Before you sign, find out the interest rate, the monthly payment, the fees and the total cost. Then pay on time, every time, and pay a credit card's full balance when you can. Watch for warning signs of too much debt: paying only the minimum (the smallest payment the card company allows), missing payments, maxed-out cards, or borrowing to pay other debts. Missed payments can bring late fees and a lower credit score.",
      "codes": [
        "FI:071",
        "FI:568"
      ]
    },
    {
      "title": "Your credit report, identity and rights",
      "text": "A credit report is a record of your accounts and how you have repaid them. Lenders use a credit score, a number based on it, to judge how likely you are to repay. Check your report and get mistakes fixed. Identity theft means someone uses your personal details without permission, often to borrow. Guard your Social Security number, passwords and PIN. A loan agreement is a contract: you must repay as it says, and the lender must keep its terms.",
      "codes": [
        "FI:072",
        "FI:073",
        "FI:063"
      ]
    },
    {
      "title": "Money for the long run",
      "text": "Big goals need early planning. For college, people use scholarships and grants, which usually are not repaid, plus savings, a job, and student loans, which must be repaid. For retirement, the years after you stop working, people save part of each paycheck for many years. In the United States, many do this through a plan at their job, such as a 401(k). A will is a legal paper that says who gets your money and belongings after you die.",
      "codes": [
        "FI:831",
        "FI:569",
        "FI:572"
      ]
    },
    {
      "title": "Picking a place for your money",
      "text": "A bank is a business that keeps deposits safe and makes loans. A credit union does the same jobs but is owned by its members. Other money firms include insurance companies and brokerages, which help people buy investments. Before you choose, compare fees, interest rates, branch and ATM locations, online and mobile banking, customer service, and whether deposits are insured. Fees and rates vary from one place to the next.",
      "codes": [
        "FI:075",
        "FI:076"
      ]
    },
    {
      "title": "Growing money and protecting it",
      "text": "Investing means buying something in the hope it grows in value. A stock is a share of ownership in a company. A bond is a loan you make to a company or government. A mutual fund pools many people's money to buy many investments. All can lose value. Insurance, such as auto or health insurance, protects you from big losses. Many people each pay a premium, a regular fee, and that money pays the few who have a covered loss.",
      "codes": [
        "FI:077",
        "FI:081"
      ]
    },
    {
      "title": "Money inside a business",
      "text": "A business must know its numbers. Its records show whether it made a profit and how much tax it owes. Owners use them to decide what to do next. Lenders and investors study them before they trust the business with money. Accounting is recording, sorting and reporting money that comes in and goes out. Finance is getting and managing money: making a budget, paying bills and workers, raising money to grow, and deciding where to invest it.",
      "codes": [
        "FI:579",
        "FI:085",
        "FI:354"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "FINE-23",
      "answer": "Interest rate"
    },
    {
      "promptId": "CRD-11",
      "answer": "Paying only the minimum"
    },
    {
      "promptId": "CRD-03",
      "answer": "Payment history"
    },
    {
      "promptId": "PFL-06",
      "answer": "Identity theft"
    },
    {
      "promptId": "FIN-03",
      "answer": "Credit union"
    },
    {
      "promptId": "FIN-01",
      "answer": "Stocks"
    },
    {
      "promptId": "FIN-01",
      "answer": "Bonds"
    },
    {
      "promptId": "INS-01",
      "answer": "Premium"
    }
  ]
};
