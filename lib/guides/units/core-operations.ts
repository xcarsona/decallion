/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "core-operations",
  "kind": "core",
  "title": "How a business runs day to day",
  "summary": "You will be able to explain what operations is and how workers keep a business safe, secure, private and stocked with supplies.",
  "area": "Operations",
  "cards": [
    {
      "title": "What operations means",
      "text": "Operations is the everyday work that keeps a business running. It takes inputs, such as materials, workers' time and equipment, and turns them into the goods or services it sells. A bakery turns flour, an oven and a baker's work into bread. Many products pass through a supply chain, a line of businesses each doing one step: a supplier provides materials, a manufacturer makes the product, a wholesaler sells it in large amounts and a retailer sells it to you.",
      "codes": [
        "OP:189",
        "OP:017",
        "OP:443"
      ]
    },
    {
      "title": "Safety rules, and speaking up",
      "text": "Employers are expected to keep workers safe, and in the United States federal and state laws require it. That is why a workplace has safety rules, training, warning signs and things like fire extinguishers and first aid kits. The exact rules vary by state and by kind of work. Your part is to follow them and to speak up. If you see a blocked exit, a broken machine or a coworker skipping a rule, tell your supervisor right away.",
      "codes": [
        "OP:004",
        "OP:005"
      ]
    },
    {
      "title": "Work safely with tools and equipment",
      "text": "Use a machine or tool only if you have been trained on it, and only the way you were shown. Wear the protective gear the job calls for, such as gloves, safety glasses or a hard hat. Keep your area clean: wipe up spills, keep walkways clear and put tools away, because slips, trips and falls are common workplace injuries. Company tools, vehicles and buildings are for work. Use them with care and follow the company's rules for them.",
      "codes": [
        "OP:006",
        "OP:007",
        "OP:008",
        "OP:442"
      ]
    },
    {
      "example": {
        "mkt": {
          "title": "A fall at Harlow Street Shoes",
          "text": "Dev slips on a wet stockroom floor at Harlow Street Shoes. Ana stays calm and checks the area is safe. She tells the manager, who calls 911 because Dev cannot stand. Nobody moves him. A worker trained in first aid stays with him, and the manager later writes an accident report. If it had been a fire, the crew would sound the alarm, lead shoppers out the nearest exit, meet at the planned spot outside and call 911 from there."
        },
        "bma": {
          "title": "A fall at Tallowmere Furniture",
          "text": "Cole slips on a wet warehouse floor at Tallowmere Furniture. Bea stays calm and checks the area is safe. She tells the supervisor, who calls 911 because Cole cannot stand. Nobody moves him. A worker trained in first aid stays with him, and the supervisor later writes an accident report. If it had been a fire, the crew would sound the alarm, lead visitors out the nearest exit, meet at the planned spot outside and call 911 from there."
        },
        "ent": {
          "title": "A fall at Ninebark Soap Works",
          "text": "Sam slips on a wet workroom floor at Ninebark Soap Works. Lena stays calm and checks the area is safe. She tells the owner, who calls 911 because Sam cannot stand. Nobody moves him. A worker trained in first aid stays with him, and the owner later writes an accident report. If it had been a fire, the crew would sound the alarm, lead visitors out the nearest exit, meet at the planned spot outside and call 911 from there."
        },
        "fin": {
          "title": "A fall at Saltmarsh Community Bank",
          "text": "Eli slips on a wet lobby floor at Saltmarsh Community Bank. Joy stays calm and checks the area is safe. She tells the manager, who calls 911 because Eli cannot stand. Nobody moves him. A worker trained in first aid stays with him, and the manager later writes an accident report. If it had been a fire, the staff would sound the alarm, lead customers out the nearest exit, meet at the planned spot outside and call 911 from there."
        },
        "ht": {
          "title": "A fall at Nutmeg Row Bistro",
          "text": "Ben slips on a wet kitchen floor at Nutmeg Row Bistro. Lena stays calm and checks the area is safe. She tells the manager, who calls 911 because Ben cannot stand. Nobody moves him. A worker trained in first aid stays with him, and the manager later writes an accident report. If it had been a fire, the crew would sound the alarm, lead guests out the nearest exit, meet at the planned spot outside and call 911 from there."
        }
      },
      "codes": [
        "OP:009",
        "OP:010"
      ]
    },
    {
      "title": "Keeping the business secure",
      "text": "Security means protecting the business's money, goods and people from theft and break-ins. Stores use security cameras, security guards, alarm systems, security tags on goods, locked display cases and rules for handling cash. Workers have habits too: greet customers, lock doors, and never share keys or alarm codes. These measures only work when everyone follows them every time. One door left unlocked or one skipped cash count can undo the rest, even on a busy day.",
      "codes": [
        "OP:013",
        "OP:152"
      ]
    },
    {
      "title": "Protecting information",
      "text": "A business holds information that must stay private. Customer data, such as names, addresses and card numbers, belongs to people who trust the business with it. A trade secret is information that helps a business compete because it is kept secret, like a recipe. Leaks can hurt customers and cost the business their trust. To protect it, use strong passwords and never share them, keep data backups, run antivirus software, lock your screen, and do not click strange links.",
      "codes": [
        "OP:153",
        "OP:441",
        "OP:064"
      ]
    },
    {
      "title": "Buying what the business needs",
      "text": "Purchasing is buying the goods and supplies a business needs, the way a pizza shop buys flour and boxes. The main steps are: identify the need, select a supplier, place the order, receive the goods and pay the invoice, which is the supplier's bill. Buyers compare suppliers on price, quality, delivery speed and reliability. A business also watches inventory, the goods on hand. It reorders when stock falls to a set level, called the reorder point, so shelves stay full.",
      "codes": [
        "OP:015",
        "OP:016",
        "OP:031"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "MKT-06",
      "answer": "Wholesaler"
    },
    {
      "promptId": "OPM-06",
      "answer": "Slips, trips and falls"
    },
    {
      "promptId": "OPM-01",
      "answer": "Security tags"
    },
    {
      "promptId": "BA-06",
      "answer": "Data backups"
    },
    {
      "promptId": "OPM-08",
      "answer": "Pay the invoice"
    },
    {
      "promptId": "OPM-05",
      "answer": "Reliability"
    },
    {
      "promptId": "OPM-04",
      "answer": "Reorder point"
    }
  ]
};
