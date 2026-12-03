/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-financial-analysis-1",
  "kind": "core",
  "title": "Money basics: earning, saving and spending",
  "summary": "You will be able to explain what money does, read a pay stub, plan a budget, run a bank account and make careful choices about saving, spending and giving.",
  "area": "Financial Analysis",
  "cards": [
    {
      "title": "What money does and how you pay",
      "text": "Money does three jobs. It is a medium of exchange: you trade it for things. It is a unit of account: prices let you compare what things are worth. It is a store of value: you can keep it and spend it later. Money comes as coins, paper bills and balances in bank accounts. You can pay with cash, a check, a debit card, a credit card or a payment app.",
      "codes": [
        "FI:058",
        "FI:059",
        "FI:060"
      ]
    },
    {
      "title": "Reading your paycheck",
      "text": "Income is money coming in. Most workers earn wages (pay for each hour) or a salary (a set yearly amount). Some also earn tips or commission, which is pay based on what they sell. A pay stub shows gross pay, everything you earned. Next come deductions. In the United States, these include federal income tax, Social Security and Medicare. What is left is net pay, the money you take home. Taxes pay for public services such as schools and roads.",
      "codes": [
        "FI:061",
        "FI:067",
        "FI:068"
      ]
    },
    {
      "title": "Why saving early pays off",
      "text": "Saving means keeping part of your income instead of spending it. A bank may pay you interest, a small payment for keeping money there. Later, that interest can earn interest too, so money saved early has more time to grow. This is why a dollar today is worth more than a dollar later. Investing means buying something, such as stock, that may gain or lose value. Pick a clear goal: what you want, its cost, and when you need it.",
      "codes": [
        "FI:270",
        "FI:062",
        "FI:065"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "Maya's month at Blue Heron Smoothies",
          "text": "Maya works weekends at Blue Heron Smoothies. She writes a budget, a plan for one month. First she lists her income: 200 dollars of net pay. She sets aside 50 dollars in savings for a used bike. She plans 90 dollars for needs, like bus fare, and 60 for wants, like movies. Spending plus saving is 200 dollars, no more than her income. Net worth is what she owns minus what she owes: 300 dollars minus 20 is 280."
        },
        "bma": {
          "title": "Jalen's month at Kestrel Row Office Services",
          "text": "Jalen works weekends at Kestrel Row Office Services. He writes a budget, a plan for one month. First he lists his income: 200 dollars of net pay. He sets aside 50 dollars in savings for a guitar. He plans 90 dollars for needs, like bus fare, and 60 for wants, like movies. Spending plus saving is 200 dollars, no more than his income. Net worth is what he owns minus what he owes: 300 dollars minus 20 is 280."
        },
        "ent": {
          "title": "Omar's month at Mudlark Car Wash",
          "text": "Omar works weekends at Mudlark Car Wash. He writes a budget, a plan for one month. First he lists his income: 400 dollars of net pay. He sets aside 100 dollars in savings for a used laptop. He plans 180 dollars for needs, like bus fare, and 120 for wants, like video games. Spending plus saving is 400 dollars, no more than his income. Net worth is what he owns minus what he owes: 500 dollars minus 50 is 450."
        },
        "fin": {
          "title": "Jalen's month at Fogbell Insurance Agency",
          "text": "Jalen works weekends at Fogbell Insurance Agency. He writes a budget, a plan for one month. First he lists his income: 240 dollars of net pay. He sets aside 60 dollars in savings for a used laptop. He plans 100 dollars for needs, like bus fare, and 80 for wants, like games. Spending plus saving is 240 dollars, no more than his income. Net worth is what he owns minus what he owes: 400 dollars minus 50 is 350."
        },
        "ht": {
          "title": "Kai's month at Brindle Oak Cafe",
          "text": "Kai works weekends at Brindle Oak Cafe. He writes a budget, a plan for one month. First he lists his income: 200 dollars of net pay. He sets aside 50 dollars in savings for a used guitar. He plans 90 dollars for needs, like bus fare, and 60 for wants, like concerts. Spending plus saving is 200 dollars, no more than his income. Net worth is what he owns minus what he owes: 300 dollars minus 20 is 280."
        }
      },
      "codes": [
        "FI:066",
        "FI:562"
      ]
    },
    {
      "title": "Running a checking account",
      "text": "A checking account holds money you plan to spend. To write a check, fill in the date, the payee (who gets paid), the amount in numbers and in words, and your signature. Pay each bill by its due date, or you may owe a late fee. The bank sends a statement that lists your deposits, withdrawals and ending balance. Compare it with your own records. This is called reconciling, and it catches mistakes.",
      "codes": [
        "FI:560",
        "FI:565",
        "FI:070"
      ]
    },
    {
      "title": "Keep records and stay safe online",
      "text": "Keep your money papers in one safe place: pay stubs, bank statements, receipts for big purchases and tax forms. When you bank online, use a strong password, never share your PIN and check your account often. Records also matter at tax time. In the United States, many workers file a tax return each year. This form compares the tax you owe with the tax already taken from your pay. If too much was taken, you get a refund.",
      "codes": [
        "FI:069",
        "FI:830",
        "FI:074"
      ]
    },
    {
      "title": "Choosing well and giving back",
      "text": "Before a big purchase, slow down and ask: Do I need it? Can I afford it? What am I giving up? The next best thing you give up is called the opportunity cost. Compare prices, and wait a day if you can. Money is also for giving. People donate to a charity, a group that works for a cause, because they care about that cause. Check that a charity is real before you give, and put giving in your budget.",
      "codes": [
        "FI:783",
        "FI:567"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "BNK-06",
      "answer": "Medium of exchange"
    },
    {
      "promptId": "BNK-06",
      "answer": "Store of value"
    },
    {
      "promptId": "PFL-03",
      "answer": "Gross pay"
    },
    {
      "promptId": "PFL-03",
      "answer": "Net pay"
    },
    {
      "promptId": "PFL-03",
      "answer": "Deductions"
    },
    {
      "promptId": "BNK-05",
      "answer": "Payee"
    },
    {
      "promptId": "BNK-09",
      "answer": "Ending balance"
    },
    {
      "promptId": "PFL-11",
      "answer": "Refund"
    }
  ]
};
