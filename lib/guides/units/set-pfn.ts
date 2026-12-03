/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "set-pfn",
  "kind": "setting",
  "title": "Finance jobs and everyday banking",
  "summary": "After this unit you can name five kinds of finance work, explain everyday banking words and name real jobs in banking, accounting, insurance and investing.",
  "cards": [
    {
      "title": "What finance is",
      "text": "Finance is the work of looking after money. Finance businesses keep money safe, keep track of it, lend it, protect people from losses and help money grow. This unit visits five kinds of finance work. Banking keeps deposits and makes loans. Accounting keeps the records. Business finance manages a company's own money. Insurance covers big losses. Investments help savings grow. Almost every business and family uses at least one of them, so finance jobs exist almost everywhere.",
      "codes": []
    },
    {
      "title": "Inside a bank",
      "text": "A bank keeps deposits safe and makes loans. A credit union does the same jobs but is owned by its members. Both offer checking accounts, savings accounts, debit cards and loans for a car, a home or college. A teller works at the counter: taking deposits, cashing checks, giving out cash and answering questions. A personal banker opens new accounts. A loan officer helps people apply for loans. The branch manager runs the whole office, which is called a branch.",
      "codes": [
        "FI:075"
      ]
    },
    {
      "title": "Everyday banking words",
      "text": "A deposit is money you put into an account. A withdrawal is money you take out. Your balance is how much the account holds. Interest is a small payment the bank adds to your savings. A fee is a charge for a service. An ATM is a cash machine. To pay without cash, people use a debit card, a credit card, a check or a payment app. A bank's phone app lets you check your balance and transfer money.",
      "codes": [
        "FI:058"
      ]
    },
    {
      "title": "Keeping score: accounting and business finance",
      "text": "Accounting is recording, sorting and reporting a business's money coming in and going out. A bookkeeper records each sale and bill. An accountant turns those records into reports and prepares taxes. An auditor checks that the records are correct. A payroll clerk works out workers' pay. Business finance is managing the company's money. A financial analyst studies the numbers to help managers decide. The chief financial officer, or CFO, leads the team that builds the budget and pays the bills.",
      "codes": [
        "FI:085"
      ]
    },
    {
      "title": "Insurance: sharing the cost of a loss",
      "text": "Insurance protects you from a loss too big to pay alone. You pay an insurance company a premium, a regular fee. The contract is a policy. Many people pay premiums, and that money pays the few who have a covered loss. Common kinds are auto, homeowners, health and life insurance. An insurance agent sells policies. An underwriter decides whether to insure someone and at what price. After a loss you file a claim, and a claims adjuster checks the damage.",
      "codes": [
        "FI:081"
      ]
    },
    {
      "title": "Investments: putting money to work",
      "text": "Investing means buying something in the hope that it grows in value. It can also lose value, and that chance is called risk. A stock is a share of ownership in a company. A bond is a loan you make to a company or government. A mutual fund pools many people's money to buy many investments. Real estate is land and buildings. A financial advisor helps people plan and choose investments. A stockbroker buys and sells stocks for customers.",
      "codes": [
        "FI:077"
      ]
    },
    {
      "example": {
        "fin": {
          "title": "A first account at Wrenfield Credit Union",
          "text": "Priya has her first paycheck from a summer job. At Wrenfield Credit Union, a personal banker opens a savings account for her, which makes her a member. She is under 18, so a parent signs too. Rules like this vary. Priya hands the check to a teller. That is a deposit, and her receipt shows the new balance. The banker says her savings will earn interest and explains the fees. Priya sets up the phone app to check her balance."
        }
      },
      "codes": []
    }
  ],
  "keyTerms": [
    {
      "promptId": "FIN-03",
      "answer": "Credit union"
    },
    {
      "promptId": "FIN-05",
      "answer": "Loan officer"
    },
    {
      "promptId": "FIN-05",
      "answer": "Bookkeeper"
    },
    {
      "promptId": "FIN-05",
      "answer": "Auditor"
    },
    {
      "promptId": "FIN-05",
      "answer": "Underwriter"
    },
    {
      "promptId": "FIN-05",
      "answer": "Claims adjuster"
    },
    {
      "promptId": "INS-01",
      "answer": "Premium"
    },
    {
      "promptId": "FIN-01",
      "answer": "Mutual funds"
    }
  ]
};
