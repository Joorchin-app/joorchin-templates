import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { root, templates, checkTemplates } from '../scripts/check-templates.mjs';
import { pageRoutePath } from '../Boiler-plate/src/lib/page-routes.js';
const read = p => readFileSync(resolve(root,p),'utf8');
test('every registered app satisfies the canonical contracts, not its own forged hashes',()=> {
  assert.deepEqual(checkTemplates(),[]);
  assert.equal(templates.length,70);
});
test('nested preview wrappers are replaced by real, independently installable app roots',()=> {
  for (const path of ['juno-park','morrow-and-moss']) {
    assert.ok(templates.some(t=>t.path===path));
    assert.ok(existsSync(resolve(root,path,'pnpm-lock.yaml')));
  }
});
test('migration has real discoverable routes, including original dynamic URLs',()=> {
  const cases={
    'car-parts-e-commerce-website':['Parts/[slug].jsx','Orders/[id].jsx','Jacks/Anatomy.jsx'],
    'clothing-ecommerce-with-marketing-psychology':['Product/[slug].jsx','Order/[id].jsx'],
    'lotka-fresh-food-store':['Checkout/Success.jsx'],
    'restaurant-website-design-brief-2':['[locale]/Menu.jsx','[locale]/Reservations.jsx'],
    'skillforge-academy':['Course/[slug].jsx','Paths/[slug].jsx'],
    'versatile-project-management-app':['Projects/[id].jsx','Welcome.jsx']
  };
  for (const [app,files] of Object.entries(cases)) for (const file of files) {
    assert.ok(existsSync(resolve(root,app,'src/pages',file)),`${app}/${file}`);
    assert.ok(pageRoutePath('src/pages/'+file));
  }
});
test('financial and course actions never acknowledge the removed local simulators',()=> {
  const checks=[['coffee-with-kian-website/src/site/lib/api.js','submitOrder'],['lotka-fresh-food-store/src/site/lib/api.js','ordersCreate'],['clothing-ecommerce-with-marketing-psychology/src/site/lib/api.js','checkoutPost']];
  for (const [file,name] of checks) {
    const body=read(file).match(new RegExp(`(?:async )?function ${name}\\([^]*?\\n?}`))?.[0];
    assert.ok(body,`${name} exists`);
    assert.match(body,/commerceMessage/);
    assert.doesNotMatch(body,/ok:\s*true|localStorage|Math.random/);
  }
  assert.doesNotMatch(read('checkovara/src/lib/cheques.js'),/localStorage|localSave|readLocal/);
  assert.doesNotMatch(read('versatile-project-management-app/src/site/actions.js'),/use server|drizzle|next\//);
});

function loadServices(app, appId, createEntity) {
  // services.js imports { createEntity, APP_ID } from "@/api/joorchin"; the
  // harness strips that import and injects both bindings, so an empty appId
  // exercises the unconfigured path exactly like a standalone `pnpm dev`.
  const source=read(`${app}/src/site/services.js`)
    .replace(/^import .*?;\n/m,'')
    .replace(/\bexport /g,'');
  return new Function('createEntity','APP_ID',`${source};return {saveInquiry,saveSubscriber};`)(createEntity, appId);
}
test('unconfigured lead/newsletter writes never call the SDK',async()=> {
  let writes=0;
  const service=loadServices('coffee-with-kian-website','',async()=>{writes++;});
  await assert.rejects(service.saveInquiry({name:'Visitor',message:'Test'}),/Connect this template/);
  await assert.rejects(service.saveSubscriber('test@example.com'),/Connect this template/);
  assert.equal(writes,0);
});
test('supported writes only resolve after SDK persistence and propagate permission failures',async()=> {
  const calls=[];
  const service=loadServices('gym-website-with-sdk-integration','test-fixture',async(model,payload)=>{calls.push({model,payload});return {_id:'server-record'};});
  assert.equal((await service.saveInquiry({fullName:'Visitor',email:'test@example.com',goal:'Training'}))._id,'server-record');
  assert.equal(calls[0].model,'inquiry');
  assert.equal(calls[0].payload.name,'Visitor');
  const denied=loadServices('gym-website-with-sdk-integration','test-fixture',async()=>{throw new Error('Permission denied');});
  await assert.rejects(denied.saveInquiry({name:'Visitor'}),/Permission denied/);
  await assert.rejects(denied.saveSubscriber('test@example.com'),/Permission denied/);
  await assert.rejects(service.saveSubscriber('not-an-email'),/valid email/);
});
test('English-only source sites keep their direction without changing protected index.html',()=> {
  for(const app of ['fitness-coach-website-development','gym-website-with-sdk-integration','clothing-ecommerce-with-marketing-psychology','versatile-project-management-app']) {
    const source=read(`${app}/src/components/PortSiteMetadata.jsx`);
    assert.match(source,/initialLanguage="en"/);
    assert.match(source,/documentElement.dir="ltr"/);
    assert.equal(read(`${app}/index.html`),read('Boiler-plate/index.html'));
  }
});
test('inquiry persistence is not described as an email delivery or gym reservation',()=> {
  assert.match(read('fitness-coach-website-development/src/site/components/Chrome.jsx'),/setState\(res.ok \? "done" : "error"\)/);
  assert.doesNotMatch(read('fitness-coach-website-development/src/site/components/Convert.jsx'),/Check your inbox for day one|their way to \{email\}/);
  assert.doesNotMatch(read('gym-website-with-sdk-integration/src/site/components/Join.jsx'),/Your free week is provisionally held|\? "Booked"/);
});
