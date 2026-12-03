/* Guide unit. Data only: the shape is described in lib/guides/types.ts. Written with AI; see docs/guide-review. */
import type { GuideUnit } from "../types";

export const unit: GuideUnit = {
  "id": "set-pht",
  "kind": "setting",
  "title": "Hospitality jobs and taking care of guests",
  "summary": "After this unit you can name the four main parts of this industry, the jobs in hotels, restaurants and travel, and the steps for taking care of a guest.",
  "cards": [
    {
      "title": "What hospitality and tourism is",
      "text": "Hospitality and tourism is the group of businesses that look after people who are away from home. Its main parts are lodging (places to sleep), food service, transportation, and attractions and events. A hotel rents rooms, usually off indoor hallways. A motel is built for drivers, with parking close to the rooms. A resort adds things to do, such as pools or a beach. A bed-and-breakfast is a small place where breakfast comes with the room. Customers are called guests.",
      "codes": []
    },
    {
      "title": "Who works in a hotel",
      "text": "A hotel is split into departments. The front desk handles check-in, check-out, reservations and guest questions. Front desk agents work there. Housekeeping cleans the rooms, changes the linens, such as sheets and pillowcases, and restocks towels. Housekeepers do this work. Food and beverage runs the restaurant. Maintenance fixes what breaks. Sales and marketing brings in new guests. A bellhop carries bags to rooms. A concierge helps guests plan, such as booking dinner. The general manager runs the hotel.",
      "codes": []
    },
    {
      "title": "Hotel words to know",
      "text": "A reservation is a room booked ahead of time for certain nights. Check-in is when you arrive, give your name and get your key. Check-out is when you leave, return the key and settle the bill. Rooms come in types. A single is for one person. A double is for two. A suite is larger, with a separate sitting area. An amenity is an extra that makes a stay nicer, such as a pool, a gym, free breakfast or Wi-Fi.",
      "codes": []
    },
    {
      "title": "Who works in a restaurant",
      "text": "Front of house is the part guests see. A host greets and seats guests. A server takes the order, brings the food and checks back. A busser clears tables. A bartender makes drinks. Back of house is the kitchen. A chef leads it, line cooks cook the orders, prep cooks get ingredients ready and a dishwasher cleans. Styles differ: quick-service, or fast food; fast casual, counter service with better food; casual dining, with servers; and fine dining, the most formal.",
      "codes": []
    },
    {
      "title": "Travel and tourism",
      "text": "Travel businesses move people: airlines, cruise lines, trains, buses and car rental companies. A pilot flies the plane. A flight attendant keeps passengers safe and comfortable on board. A gate agent helps passengers board at the airport gate. A travel agent plans and books trips. A tour guide leads visitors and explains what they see. People travel for vacation, for business or to visit family. Many go to see attractions, such as theme parks, museums, national parks and beaches.",
      "codes": []
    },
    {
      "title": "Guest service basics",
      "text": "Good guest service starts with putting the guest first. A guest's need comes before your other tasks. Greet every guest with a smile and a hello. Listen to what they ask for. When something goes wrong, listen first, then apologize. Fix the problem, or find someone who can. Then thank the guest for telling you. If you do not know an answer, do not guess. Say you will find out, and ask a manager.",
      "codes": [
        "CR:004",
        "CR:010"
      ]
    },
    {
      "example": {
        "ht": {
          "title": "A full house at Harbor Lantern Inn",
          "text": "A family reaches Harbor Lantern Inn at noon, before check-in time, and their room is not clean yet. Priya, the front desk agent, greets them and listens. She apologizes for the wait. She cannot fix it herself, so she does what she can. She stores their bags, offers a free drink and promises a text when housekeeping finishes the room. The manager adds free breakfast to make up for the wait. Priya thanks the family for their patience."
        }
      },
      "codes": [
        "CR:010"
      ]
    }
  ],
  "keyTerms": [
    {
      "promptId": "HT-02",
      "answer": "Bed and breakfast"
    },
    {
      "promptId": "HT-01",
      "answer": "Food and beverage"
    },
    {
      "promptId": "LDG-02",
      "answer": "Concierge"
    },
    {
      "promptId": "LDG-02",
      "answer": "Bellhop"
    },
    {
      "promptId": "LDG-01",
      "answer": "Suite"
    },
    {
      "promptId": "RFS-03",
      "answer": "Busser"
    },
    {
      "promptId": "RFS-02",
      "answer": "Prep cook"
    },
    {
      "promptId": "RFS-01",
      "answer": "Fine dining"
    }
  ]
};
