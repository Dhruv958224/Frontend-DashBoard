// Fictional sample data for the assignment. No real customers or financial data.
export const clients = [
  {id:'c1',name:'Northstar Studio',industry:'Lifestyle',contact:'Maya Chen',initials:'NS',color:'#d9e6ff',lastSaid:'"The new launch looks great. Can you send the final social cut before Friday?"',saidWhen:'Today · 9:12 AM',nextCall:'10:10 AM',notes:'Confirm final social assets and next campaign timeline.'},
  {id:'c2',name:'Juniper Foods',industry:'Food & beverage',contact:'Eli Shah',initials:'JF',color:'#fce4d5',lastSaid:'"We will approve the menu photos after our internal review."',saidWhen:'Yesterday · 4:30 PM',nextCall:'Tomorrow',notes:'Review pending photo approval.'},
  {id:'c3',name:'Atlas Homes',industry:'Real estate',contact:'Rae Patel',initials:'AH',color:'#d4f1e5',lastSaid:'"Please share the updated renders."',saidWhen:'Monday · 2:20 PM',nextCall:'Friday',notes:'Review campaign delivery.'}
];
export const projects = [
  {id:'P-101',title:'Summer campaign launch',clientId:'c1',owner:'Alex',status:'Blocked',due:'Today',waiting:'client',detail:'Waiting for final brand approval'},
  {id:'P-102',title:'Social video edits',clientId:'c1',owner:'Sam',status:'In progress',due:'Today',waiting:'us',detail:'Export final cut before the client call'},
  {id:'P-103',title:'Menu photography',clientId:'c2',owner:'Alex',status:'In review',due:'Tomorrow',waiting:'client',detail:'Client reviewing selected images'},
  {id:'P-104',title:'Website refresh',clientId:'c3',owner:'Jamie',status:'In progress',due:'Friday',waiting:'us',detail:'Complete homepage revisions'},
  {id:'P-105',title:'Brand toolkit',clientId:'c1',owner:'Jamie',status:'Done',due:'Yesterday',waiting:null,detail:'Delivered final brand assets'}
];
export const finance = [
  {id:'INV-204',title:'Launch milestone invoice',clientId:'c1',amount:24000,status:'Awaiting payment',due:'Today',waiting:'client',detail:'Invoice issued; payment not yet received'},
  {id:'INV-205',title:'Retainer renewal',clientId:'c2',amount:18000,status:'Draft',due:'Tomorrow',waiting:'us',detail:'Finance must send invoice'},
  {id:'INV-206',title:'Design sprint deposit',clientId:'c3',amount:12000,status:'Paid',due:'Yesterday',waiting:null,detail:'Payment received'}
];
export const hiring = [
  {id:'H-31',title:'Motion designer',clientId:'c1',owner:'Jordan',status:'Interview',due:'Today',waiting:'us',detail:'Confirm interview panel'},
  {id:'H-32',title:'Product designer',clientId:'c3',owner:'Jordan',status:'Shortlisting',due:'This week',waiting:'us',detail:'Create shortlist'},
  {id:'H-33',title:'Content writer',clientId:'c2',owner:'Sam',status:'Approved',due:'Completed',waiting:null,detail:'Offer accepted'}
];
export const sales = [
  {id:'S-41',title:'Q3 campaign expansion',clientId:'c1',value:65000,status:'Proposal sent',due:'Today',waiting:'client',detail:'Client reviewing scope and budget'},
  {id:'S-42',title:'Annual content package',clientId:'c2',value:82000,status:'Discovery',due:'Thursday',waiting:'us',detail:'Prepare follow-up deck'},
  {id:'S-43',title:'Website support',clientId:'c3',value:31000,status:'Negotiation',due:'Friday',waiting:'client',detail:'Waiting for feedback'}
];
export const modules = ['Projects','Clients','Finance','Hiring','Sales'];
export const records = {Projects:projects,Finance:finance,Hiring:hiring,Sales:sales};
export const money = value => '₹' + value.toLocaleString('en-IN');
export const clientName = id => clients.find(c=>c.id===id)?.name || 'Unknown client';
