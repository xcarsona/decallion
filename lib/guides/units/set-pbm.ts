/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "set-pbm",
  "kind": "setting",
  "title": "Office roles and business careers",
  "summary": "After this unit you can say who is who in a company, name the four functions of management and describe jobs in human resources, operations and office support.",
  "cards": [
    {
      "title": "The people who keep a business running",
      "text": "Business management and administration is the work that keeps an organization running behind the scenes. It means organizing people, information and daily tasks so that everyone else can do their jobs. This unit visits five kinds of work. Office support keeps the office running. Business information handles records and computer systems. General management leads teams. Human resources looks after workers. Operations makes and delivers what the business sells. Stores, hospitals, schools and factories all need these jobs.",
      "codes": [
        "PD:025"
      ]
    },
    {
      "title": "Who is who in a company",
      "text": "At the top of a company is the owner or the chief executive officer, called the CEO. Other top titles are president and chief financial officer, who is in charge of the company's money. Managers run departments, such as marketing, sales, finance, human resources, operations, information technology and customer service. Supervisors direct the employees who do the daily work. This order, which shows who reports to whom, is the chain of command. Take a question to your own supervisor first.",
      "codes": [
        "PD:252"
      ]
    },
    {
      "title": "The four jobs of a manager",
      "text": "Management is getting work done through other people. Managers do four main things, called the functions of management. Planning is setting a goal and deciding how to reach it. Organizing is arranging the people, tools and tasks. Leading is guiding and encouraging workers. Controlling is checking results against the plan and fixing problems. An office manager who sets a filing deadline, assigns the work, cheers the team on and checks the finished files has done all four.",
      "codes": [
        "SM:001"
      ]
    },
    {
      "title": "Human resources: looking after the people",
      "text": "Human resources, or HR, is the department that looks after a company's workers. Finding people to hire is called recruiting. HR posts job openings, collects applications, interviews people and helps choose whom to hire. It arranges training, handles pay and benefits such as health insurance, and helps keep workplace rules fair. A recruiter finds people for open jobs. A trainer teaches workers their jobs. A human resources manager runs the department. In a small business, the owner often does this.",
      "codes": [
        "HR:410"
      ]
    },
    {
      "title": "Operations: making and delivering",
      "text": "Operations is the day-to-day work of making and delivering what a business sells. Operations workers buy supplies, schedule workers, check quality, keep people safe and ship orders. A purchasing agent buys the materials and supplies the business needs. A warehouse supervisor leads the crew that stores goods and packs orders. An operations manager makes sure the whole process runs on time and at a sensible cost. When operations works well, customers get the right product when they expect it.",
      "codes": [
        "OP:189"
      ]
    },
    {
      "title": "Office support and business information",
      "text": "Office support workers keep an office running. A receptionist greets visitors and answers the phone. An administrative assistant schedules meetings, writes emails and keeps files in order. An office manager orders supplies and makes sure the office runs smoothly. Business information jobs handle facts and computers. A data entry clerk types records into a computer system. An IT support worker fixes computer problems. Their everyday tools are email, spreadsheets, databases and payroll software, which works out each worker's pay.",
      "codes": []
    },
    {
      "example": {
        "bma": {
          "title": "Nina's first week at Sorrelbank Cycle Works",
          "text": "Nina starts as an office assistant at Sorrelbank Cycle Works, a bike maker. The recruiter from human resources who hired her hands her a name badge, a handbook and a schedule. She learns her coworkers' names and meets her supervisor, the office manager. When her laptop will not start, IT support fixes it. A question about her paycheck goes to human resources. In the factory, operations workers build bikes and ship orders. By Friday Nina knows which department handles what."
        }
      },
      "codes": []
    }
  ],
  "keyTerms": [
    {
      "promptId": "BMA-01",
      "answer": "Organizing"
    },
    {
      "promptId": "BMA-01",
      "answer": "Controlling"
    },
    {
      "promptId": "BA-05",
      "answer": "Chief executive officer"
    },
    {
      "promptId": "BA-05",
      "answer": "Chief financial officer"
    },
    {
      "promptId": "HRM-07",
      "answer": "Recruiting"
    },
    {
      "promptId": "BA-09",
      "answer": "Administrative assistant"
    },
    {
      "promptId": "BA-09",
      "answer": "Data entry clerk"
    },
    {
      "promptId": "BMAE-04",
      "answer": "Purchasing agent"
    }
  ]
};
