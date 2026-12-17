import {validate} from "../fields";
export const questions = [
 {name:"Stage", title:"Where is your business today?", hint:"This call is for owners ready to invest in their growth. Tell us where you’re headed, then meet the team who would build your systems and coach you for 12 weeks.", choices:["I’m preparing to launch","I’m established but need more customers","I’m established and ready to scale","I want to bring marketing in-house"]},
 {name:"Contact",title:"Where can we reach you?",hint:"Our team will use these details to follow up about your call."},
 {name:"Industry",title:"What kind of service do you offer?",hint:"Don’t see your industry? Choose “Another service business” and tell us what you do.",choices:["Contracting & home services","Med spa","Aesthetics & beauty","Fitness & studios","Health & wellness","Professional services","Events & creative services","Other"]},
 {name:"Website",title:"Do you have a website?",choices:["Yes","No","It’s in progress"]},
 {name:"Systems",title:"What do you already have in place?",hint:"Select everything you use.",choices:["Website","Dedicated landing page","Google Business Profile","Google Ads","Facebook Ads","Instagram Ads","CRM","Automated follow-up","Online booking or scheduling","None of the above"]},
 {name:"Management",title:"Who manages your marketing?",choices:["I manage it myself","I pay a marketing agency","I have an internal team","I’m not actively marketing"]},
 {name:"Challenge",title:"What’s your biggest challenge?",choices:["Generating consistent leads","Turning leads into paying customers","Following up with potential customers","Knowing which marketing works","Paying too much for an agency","Depending on paid lead platforms","Knowing where to start","Growing without adding to my workload","Other"]},
 {name:"Investment",title:"What do you invest in marketing each month?",hint:"Include ad spend, agency fees and marketing tools.",choices:["$0","Under $1,000","$1,000–$2,999","$3,000–$4,999","$5,000–$9,999","$10,000+"]},
 {name:"Revenue",title:"What’s your monthly revenue?",hint:"Optional. A rough range is enough to help us set realistic goals."},
 {name:"Goals",title:"What would you like to achieve in the next 90 days?",hint:"Think about the clients, appointments, projects or revenue you’re working toward."},
 {name:"Timeline",title:"If we’re a fit, when would you be ready to invest?",hint:"Our 12-week program includes a custom build and weekly coaching. We’ll discuss the cost together on the call.",choices:["As soon as possible","Within 30 days","Within 90 days","I’m exploring my options"]},
];
export type Answers=Record<string,string>;
export const contacts=["Name","Business name","Email","Phone"];
export function keysFor(q:string,a:Answers){
 if(q==="Contact")return contacts;
 if(q==="Website"&&a.Website==="Yes")return [q,"Current website"];
 if((q==="Industry"||q==="Challenge")&&a[q]==="Other")return [q,"Other "+q.toLowerCase()];
 return [q];
}
export function errorFor(i:number,a:Answers){
 const q=questions[i], val=a[q.name];
 if(q.name==="Systems"){
  const selected=(val||"").split(" | ");
  if(selected.some(s=>!q.choices?.includes(s))||(selected.length>1&&selected.includes("None of the above")))return "Select at least one option.";
 }else if(q.choices&&!q.choices.includes(val))return "Choose an answer to continue.";
 for(const key of keysFor(q.name,a)){
  const v=(a[key]||"").trim();
  if(key==="Revenue"&&!v)continue;
  if(!v||!validate(key,v))return key==="Phone"?"Enter a valid phone number.":key==="Email"?"Enter a valid email address.":key==="Current website"?"Enter your website address, like example.com.":key==="Goals"?"Share a goal to help us prepare.":"Please complete the "+key.toLowerCase()+" field.";
 }
 return "";
}
export function cleanAnswers(raw:unknown,partial:boolean){
 if(!raw||typeof raw!=="object")return null;
 const a:Answers={};
 for(const q of questions.slice(0,partial?2:questions.length)){
  for(const key of keysFor(q.name,raw as Answers)){
   const v=(raw as Answers)[key]??"";
   if(typeof v!=="string"||v.length>800)return null;
   a[key]=v.trim();
  }
  if(errorFor(questions.indexOf(q),a))return null;
 }
 return a;
}
