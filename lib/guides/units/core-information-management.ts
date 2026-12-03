/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-information-management",
  "kind": "core",
  "title": "Finding facts and using computers at work",
  "summary": "You will be able to find facts you can trust, turn them into a decision, and pick the right computer tool for a job at work.",
  "area": "Information Management",
  "cards": [
    {
      "title": "Information is a business tool",
      "text": "Information management means collecting, sorting, storing and sharing facts so the right person can find them when they are needed. A business runs on facts such as what sold, who ordered and what things cost. Before you start looking, decide what you need to know. Write your question down, list what you already know and note when the answer is due. A clear question keeps you from collecting piles of facts you never use.",
      "codes": [
        "NF:110",
        "NF:077"
      ]
    },
    {
      "title": "Find it fast",
      "text": "Start with the place most likely to hold the answer: company records, a coworker who knows, a library or the web. A search engine is a website that finds pages matching the words you type. Those words are called keywords. Type a few exact keywords, not a whole sentence. Put quotation marks around a phrase to find those words together. If the results are poor, try different keywords.",
      "codes": [
        "NF:078",
        "NF:006"
      ]
    },
    {
      "title": "Can you trust it?",
      "text": "Not everything you find is true, so check a source before you use it. Ask who wrote it and whether that person knows the subject. Ask when it was written, because old facts can be out of date. Ask why it was written: to inform you, or to sell you something. Then see whether a second source agrees. A source that passes these checks is called reliable, which means you can depend on it.",
      "codes": [
        "NF:079"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "A helmet decision at Juniper Lane Bikes",
          "text": "Rosa owns Juniper Lane Bikes. Her question: should she order more helmets for spring? Her sales records show that helmets sold out twice last spring. She asks three regular customers, and all of them want more colors. Her conclusion fits the facts: order more helmets, in more colors. She acts on it by placing the order. Then she saves her notes in a folder labeled with the year, so she can find them next spring."
        },
        "bma": {
          "title": "A paper decision at Cobbleway Tax Services",
          "text": "Imani is the office manager at Cobbleway Tax Services. Her question: should she order more printer paper for spring? Her supply records show that the office ran out twice last spring. She asks three coworkers, and all of them want more folders. Her conclusion fits the facts: order more paper, and more folders. She acts on it by placing the order. Then she saves her notes in a folder labeled with the year, so she can find them next spring."
        },
        "ent": {
          "title": "A candle decision at Velvet Acorn Candles",
          "text": "Hana owns Velvet Acorn Candles. Her question: should she make more pine candles for winter? Her sales records show that pine candles sold out twice last winter. She asks three regular customers, and all of them want more sizes. Her conclusion fits the facts: make more pine candles, in more sizes. She acts on it by ordering the wax. Then she saves her notes in a folder labeled with the year, so she can find them next winter."
        },
        "fin": {
          "title": "An evening-hours decision at Birchlight Tax Service",
          "text": "Gwen owns Birchlight Tax Service. Her question: should she offer more evening appointments this spring? Her appointment records show that evening times were full most weeks last spring. She asks three regular clients, and all of them want Saturday times too. Her conclusion fits the facts: add evening appointments, and open on Saturdays. She acts on it by changing the schedule. Then she saves her notes in a folder labeled with the year, so she can find them next spring."
        },
        "ht": {
          "title": "An iced tea decision at Dapplewood Cafe",
          "text": "Mei owns Dapplewood Cafe. Her question: should she order more iced tea for summer? Her sales records show that iced tea sold out twice last summer. She asks three regular guests, and all of them want more flavors. Her conclusion fits the facts: order more iced tea, in more flavors. She acts on it by placing the order. Then she saves her notes in a folder labeled with the year, so she can find them next summer."
        }
      },
      "codes": [
        "NF:278",
        "NF:080",
        "NF:081"
      ]
    },
    {
      "title": "How technology changes business",
      "text": "Technology helps a business work faster, make fewer mistakes, lower its costs and reach more customers. A shop can take online orders while its doors are closed. An information system is the people, computers and programs, such as cashiers, registers and sales software, that collect data and turn it into useful information. Data is raw facts, such as every sale recorded at a register. Information is data that has been organized, such as a report of this week's best-selling item.",
      "codes": [
        "NF:003",
        "NF:083"
      ]
    },
    {
      "title": "The right program for the job",
      "text": "Pick software by the job. A word processor is for writing text, such as letters and reports, and setting how it looks. A spreadsheet holds numbers in a grid of rows and columns. It does the math for you, so it suits budgets and charts. A database stores many records and lets you sort and search them. A record is one entry, such as one customer's details. Presentation software builds slides to show while you speak to a group.",
      "codes": [
        "NF:007",
        "NF:010",
        "NF:009",
        "NF:008"
      ]
    },
    {
      "title": "Email, calendars and shared tools",
      "text": "A work email needs a clear subject line, a greeting, a short message and a sign-off with your name. Before you send it, check the address of the recipient, the person you are writing to. A calendar tool keeps your meetings and deadlines. A contact list keeps names, phone numbers and email addresses. A to-do list keeps your tasks. Shared online tools let a team work in one file at the same time, so everyone sees the latest version.",
      "codes": [
        "NF:004",
        "NF:005",
        "NF:011"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "BA-04",
      "answer": "Spreadsheet"
    },
    {
      "promptId": "BA-04",
      "answer": "Database"
    },
    {
      "promptId": "BA-04",
      "answer": "Word processing"
    },
    {
      "promptId": "BA-04",
      "answer": "Presentation software"
    },
    {
      "promptId": "BMAE-35",
      "answer": "Subject line"
    },
    {
      "promptId": "BMAE-36",
      "answer": "To-do list"
    },
    {
      "promptId": "NFG-07",
      "answer": "Use quotation marks"
    },
    {
      "promptId": "NFG-01",
      "answer": "Other sources agree"
    }
  ]
};
