/* ==========================================================================
   Smart H Muravani — Electricity Bill Announcements Data File
   ==========================================================================
   HOW TO ADD OR UPDATE AN ANNOUNCEMENT:
   1. Copy one of the templates below and paste it inside
      ELECTRICITY_ANNOUNCEMENTS = [ ... ].
   2. Always put the newest announcement at the TOP of the list.
   3. Allowed "category" values (exact spelling):
        - "bill-reminder"   -> Monthly Bill Reminder
        - "last-date"       -> Last Date for Bill Payment
        - "shutdown"        -> Power Shutdown Notice
        - "maintenance"     -> Electricity Maintenance Updates
        - "emergency"       -> Emergency Electricity Updates
   4. Leave dueDate or publishedDate as "" (empty string) when an official
      date has NOT been announced — NEVER enter fake dates or bill amounts.
   5. Set urgent: true to highlight critical last-date, shutdown, or emergency
      notices with an Urgent badge and accent border.
   6. Save this file and upload it to GitHub (alongside index.html).
   ========================================================================== */

window.OFFICIAL_ELECTRICITY_PAYMENT_URL = "https://www.apspdcl.in/";

window.ELECTRICITY_ANNOUNCEMENTS = [
  {
    title: "Monthly Electricity Bill Payment Reminder",
    description:
      "Monthly electricity bill payment reminder. Please check your bill and pay before the official due date to avoid late payment charges.",
    month: "Monthly Reminder",
    dueDate: "", // Leave empty until an official due date is announced
    category: "bill-reminder",
    publishedDate: "",
    instructions:
      "Keep your 13-digit APSPDCL Service Number ready, visit the official APSPDCL portal (apspdcl.in), open 'Pay Bill' / 'Know & Pay Your Bill', and pay online via UPI, Net Banking, or Debit/Credit Card.",
    urgent: false,
    paymentUrl: "https://www.apspdcl.in/"
  }

  /* ------------------------------------------------------------------------
     COPY-PASTE TEMPLATES (uncomment and fill ONLY with officially confirmed details)

  ,
  {
    title: "Last Date for Electricity Bill Payment — <Month Year>",
    description:
      "Official last date reminder for H. Muravani consumers to pay their monthly electricity bill without late charges.",
    month: "<Month Year>",
    dueDate: "<DD Mon YYYY>", // Enter only officially confirmed due date
    category: "last-date",
    publishedDate: "<DD Mon YYYY>",
    instructions:
      "Pay online on apspdcl.in using your 13-digit Service Number or at an authorized MeeSeva / payment counter.",
    urgent: true,
    paymentUrl: "https://www.apspdcl.in/"
  },
  {
    title: "Scheduled Power Shutdown Notice — H. Muravani",
    description:
      "Confirmed power supply interruption details, affected areas, and expected restoration window.",
    month: "<Month Year>",
    dueDate: "",
    category: "shutdown",
    publishedDate: "<DD Mon YYYY>",
    instructions:
      "Store drinking water in advance and keep mobile phones charged. For updates call APSPDCL helpline 1912.",
    urgent: true,
    paymentUrl: "https://www.apspdcl.in/"
  },
  {
    title: "Electricity Maintenance Update",
    description:
      "Details of confirmed transformer, feeder, or line maintenance affecting Pedda Kadubur / H. Muravani.",
    month: "<Month Year>",
    dueDate: "",
    category: "maintenance",
    publishedDate: "<DD Mon YYYY>",
    instructions:
      "Stay away from poles and loose wires during maintenance. Report faults at 1912.",
    urgent: false,
    paymentUrl: "https://www.apspdcl.in/"
  },
  {
    title: "Emergency Electricity Update",
    description:
      "Urgent safety or storm-related outage advisory from APSPDCL / local officials.",
    month: "<Month Year>",
    dueDate: "",
    category: "emergency",
    publishedDate: "<DD Mon YYYY>",
    instructions:
      "Call 1912 for electricity faults or 112 for immediate life-safety emergencies.",
    urgent: true,
    paymentUrl: "https://www.apspdcl.in/"
  }
  ------------------------------------------------------------------------ */
];
