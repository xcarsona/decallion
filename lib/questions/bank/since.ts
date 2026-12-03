/* The first day the prompts written for the event guides may appear in a daily round, as a day key. Daily rounds are
   worked out forward from day to day, so a prompt must never be given a day that has already passed.

   PROVISIONAL: this far-off day keeps the guide prompts out of every daily round until the real release day is set
   (it is set once, just before the guides are merged). Guides, Practice and Unlimited use the prompts already. */
export const GUIDES_SINCE = 29991231;
