export const moduleSets=[
 {set:"A",name:"Core Billing",short:"Sales, billing & payment",items:["Business onboarding & settings","Clients & contacts","Products & Services","Quote / Estimate","Draft Invoices","Invoices","Invoice PDFs","Invoice reporting","Payments","Customer email handoff"]},
 {set:"B",name:"Financial Documents",short:"Post-invoice finance",items:["Receipts","Credit Notes","Statements"]},
 {set:"C",name:"Cash & Expenses",short:"Day-to-day books",items:["Cashbook","Expense Book"]},
 {set:"D",name:"Work & Billing",short:"Work that feeds billing",items:["Job Cards","Time Billing","Rent Book"]},
 {set:"E",name:"Fulfilment & Warranty",short:"Post-invoice operations",items:["Warranty Cards","Delivery Notes"]},
 {set:"F",name:"Business Operations",short:"Operational business records",items:["Staff Records","Staff Roster / Scheduling","Attendance","Timesheets","Stock Control","Customer Price List","Asset Register","Vehicle Logbook","Company Documents"]}
];
export const allModuleCount=moduleSets.reduce((n,s)=>n+s.items.length,0);
