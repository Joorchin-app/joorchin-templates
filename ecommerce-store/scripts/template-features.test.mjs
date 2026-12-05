import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {localDay,streak,filterCards,validateRecord,hasDependents,financeSummary,csv,text,words,money,displayDate} from '../src/site/shared.js';
import {savePublic,loadWorkspace,writeRecord} from '../src/site/persistence.js';
import {emptyCheckout,emptyAddress,emptyCustomer,filled,addressComplete,customerComplete,canPlaceOrder,paymentLabel,shippingLabel,availablePaymentMethods} from '../src/site/checkout.js';
const config=JSON.parse(readFileSync(new URL('../src/site/config.json',import.meta.url)));
test('bilingual content and UI keys are complete',()=>{
 assert.deepEqual(Object.keys(words.en).sort(),Object.keys(words.fa).sort());
 for(const key of ['brand','title','intro'])for(const lang of ['en','fa'])assert.ok(config[key][lang]);
 assert.notEqual(money(1234,'en'),money(1234,'fa'));assert.notEqual(displayDate('2027-01-01','en'),displayDate('2027-01-01','fa'));
 for(const card of config.cards||[])for(const key of ['title','body','category'])for(const lang of ['en','fa'])assert.ok(card[key][lang]);
});
test('unconfigured writes and invalid consent never call the transport',async()=>{
 let count=0;const create=async()=>{count++;return {_id:'persisted'};};
 await assert.rejects(savePublic(create,'','inquiry',{email:'me@example.com',language:'en',consent:true}));
 await assert.rejects(savePublic(create,'app','inquiry',{email:'bad',language:'en',consent:true}));
 await assert.rejects(savePublic(create,'app','inquiry',{email:'me@example.com',language:'en',consent:false}));assert.equal(count,0);
});
test('public saves acknowledge actual persistence only and preserve language',async()=>{
 const calls=[];const payload={email:'me@example.com',language:'fa',consent:true};
 assert.equal((await savePublic(async(...args)=>{calls.push(args);return {_id:'record'};},'app','subscriber',payload))._id,'record');
 assert.equal(calls[0][1].language,'fa');
 await assert.rejects(savePublic(async()=>{throw new Error('denied');},'app','subscriber',payload),/denied/);
 await assert.rejects(savePublic(async()=>({}),'app','subscriber',payload),/persisted/);
});
test('private workspace never replaces a server failure with demo rows',async()=>{
 await assert.rejects(loadWorkspace(async()=>[],'',[{name:'note'}]),/identity/);
 await assert.rejects(loadWorkspace(async()=>{throw new Error('denied');},'app',[{name:'note'}]),/denied/);
 assert.deepEqual(await loadWorkspace(async()=>[{id:'server'}],'app',[{name:'note'}]),{note:[{id:'server',_id:'server'}]});
 const row=await writeRecord({create:async()=>({_id:'new'}),update:async()=>({_id:'old'})},'app','note',null,{language:'en'});assert.equal(row._id,'new');
 await assert.rejects(writeRecord({update:async()=>{throw new Error('denied');}},'app','note','old',{}),/denied/);
});
test('calendar streak handles today, yesterday, gaps, duplicates and year boundaries',()=>{
 const rows=['2026-12-31','2027-01-01','2027-01-01','2027-01-02'].map(date=>({habitId:'a',date}));
 assert.equal(streak(rows,'a','2027-01-02'),3);assert.equal(streak(rows,'a','2027-01-03'),3);assert.equal(streak(rows,'a','2027-01-04'),0);assert.equal(streak(rows,'b','2027-01-02'),0);
 assert.equal(localDay(new Date(2027,0,2,23,59)),'2027-01-02');
});
test('record validation guards foreign references, duplicates and numeric counts',()=>{
 const model={name:'item',fields:[{key:'quantity',type:'number'}]};
 for(const quantity of [-1,NaN,1.2,''])assert.throws(()=>validateRecord(model,{quantity},{},null));
 assert.equal(validateRecord(model,{quantity:'2'},{},null).quantity,2);
 assert.throws(()=>validateRecord({name:'note',fields:[{key:'notebookId',type:'ref:notebook'}]},{notebookId:'missing'},{notebook:[]},null));
 assert.throws(()=>validateRecord({name:'checkin',fields:[]},{habitId:'a',date:'2027-01-01'},{checkin:[{habitId:'a',date:'2027-01-01'}]},null));
 assert.equal(hasDependents([{name:'note',fields:[{key:'notebookId',type:'ref:notebook'}]}],{note:[{notebookId:'n'}]},'notebook','n'),true);
});
test('sample financial summary excludes paid invoices from outstanding and overdue',()=>{
 assert.deepEqual(financeSummary({invoice:[{status:'Paid',amount:30,dueDate:'2026-01-01'},{status:'Sent',amount:20,dueDate:'2026-01-01'},{status:'Draft',amount:10,dueDate:'2028-01-01'}],expense:[{amount:4}]},'2027-01-01'),{outstanding:30,expenses:4,overdue:1});
});
test('search works in both languages and respects categories',()=>{
 const cards=[{title:{en:'Chair',fa:'صندلی'},body:{en:'Oak',fa:'بلوط'},category:{en:'Living',fa:'نشیمن'}}];
 assert.equal(filterCards(cards,'صندلی','all','fa').length,1);assert.equal(filterCards(cards,'CHAIR','Living','en').length,1);assert.equal(filterCards(cards,'','Other','en').length,0);
});
test('CSV escapes quotes, newlines and formula prefixes',()=>{
 const result=csv([{title:'=SUM(1,2)'},{title:'a"b\nc'}],[{key:'title'}]);assert.ok(result.includes('"\'=SUM(1,2)"'));assert.ok(result.includes('a""b\nc'));
});

test('all category-specific demo records satisfy the editor contract',()=>{
 if(!config.models)return;
 const data=Object.fromEntries(config.models.map(m=>[m.name,m.rows.map((r,i)=>({...r,_id:`demo-${m.name}-${i+1}`}))]));
 for(const model of config.models)for(const row of data[model.name])assert.doesNotThrow(()=>validateRecord(model,row,data,row._id));
});

test('checkout helpers gate incomplete submissions without inventing totals',()=>{
 const cart={items:[{lineId:'l1',qty:2}],total:0};
 const form=emptyCheckout();
 assert.equal(filled(''),false);
 assert.equal(addressComplete(emptyAddress()),false);
 assert.equal(customerComplete(emptyCustomer()),false);
 assert.equal(canPlaceOrder(null,form,'m1','online'),false);
 assert.equal(canPlaceOrder(cart,form,'','online'),false);
 assert.equal(canPlaceOrder(cart,form,'m1',''),false);
 assert.equal(canPlaceOrder(cart,form,'m1','online'),false);
 const complete={address:{province:'Tehran',city:'Tehran',line1:'12 Mashhad St',building:'2',unit:'3',postalCode:'1234567890'},customer:{name:'Ada',phone:'09121234567',email:'ada@example.com'}};
 assert.equal(canPlaceOrder(cart,complete,'m1','online'),true);
 assert.equal(canPlaceOrder(cart,complete,'m1','online',{addressCity:'nope'}),false);
});

test('payment and shipping labels follow the server choices and fall back safely',()=>{
 assert.equal(paymentLabel('online','en'),'Online payment');
 assert.equal(paymentLabel('cardtocard','fa'),'کارت به کارت');
 assert.equal(paymentLabel('unknown','en'),'unknown');
 assert.deepEqual(availablePaymentMethods({online:true,cod:false,cardtocard:true}),['online','cardtocard']);
 assert.deepEqual(availablePaymentMethods(null),[]);
 assert.equal(shippingLabel([{id:'s1',name:'Tipax'}],'s1','en'),'Tipax');
 assert.equal(shippingLabel([{id:'s1',name:'Tipax'}],'missing','en'),'');
});
