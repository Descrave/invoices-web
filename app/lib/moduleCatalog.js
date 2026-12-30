export const moduleSets=[
 {set:"A",name:"Core Billing",short:"Sales, billing & payment",items:["Business onboarding & settings","Clients & contacts","Products & Services","Quote / Estimate","Draft Invoices","Invoices","Invoice PDFs","Invoice reporting","Payments","Customer email handoff"]},
 {set:"B",name:"Financial Documents",short:"Post-invoice finance",items:["Receipts","Credit Notes","Statements"]},
 {set:"C",name:"Cash & Expenses",short:"Day-to-day books",items:["Cashbook","Expense Book"]},
 {set:"D",name:"Work & Billing",short:"Work that feeds billing",items:["Job Cards","Time Billing","Rent Book"]},
 {set:"E",name:"Fulfilment & Warranty",short:"Post-invoice operations",items:["Warranty Cards","Delivery Notes"]},
 {set:"F",name:"Business Operations",short:"Operational business records",items:["Staff Records","Staff Roster / Scheduling","Attendance","Timesheets","Stock Control","Customer Price List","Asset Register","Vehicle Logbook","Company Documents"]}
];
export const allModuleCount=moduleSets.reduce((n,s)=>n+s.items.length,0);

// AI is a cross-suite assistant, not a seventh module set. Credits are separate from unlimited document usage.
export const assistCapabilities = [
  {title:"Ask about your business",text:"Find answers from supported business records and documents you can access."},
  {title:"Find the right record",text:"Search invoices, draft invoices, quotes, job cards, time records, rent books, warranty cards and delivery notes."},
  {title:"Prepare a draft",text:"Ask for a proposed quote, invoice, job or time record. Review and approve before saving."},
  {title:"Stay in control",text:"Descrave Assist helps you work faster, but does not independently commit business changes."},
];
export const assistCredits = {free:20,core:200,complete:600};
