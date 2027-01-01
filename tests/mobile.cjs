const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
delete process.env.GEMINI_API_KEY;
const {preview}=await import(pathToFileURL(path.resolve('node_modules/vite/dist/node/index.js')));
const server=await preview({build:{outDir:path.resolve(process.argv[2])},preview:{host:'127.0.0.1',port:0,open:false}});
const browser=await chromium.launch({executablePath:process.env.TEST_BROWSER,headless:true});
try{
const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,acceptDownloads:true});
p.setDefaultTimeout(7000);
const origin='http://127.0.0.1:'+server.httpServer.address().port;
await p.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
await p.goto(origin);
for(const language of ['EN','AR']){
 await p.goto(origin);
 await p.getByRole('button',{name:language,exact:true}).click();
 await p.click('#fictional');
 assert((await p.inputValue('textarea')).includes('@example.invalid'));
 assert.equal(await p.locator('main').evaluate(el=>getComputedStyle(el).direction),language==='AR'?'rtl':'ltr');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const req=p.waitForResponse(r=>r.url()===origin+'/api/assessment');
 await p.locator('[data-action=assess]').first().click();
 const response=await req;assert.equal(response.status(),503);assert.equal(response.request().postData(),'{}');
 await p.getByText(/GEMINI_API_KEY/).waitFor();
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log(language,'fictional preview, mobile layout and missing server key passed');
}
}finally{await browser.close();server.httpServer.close()}
})().catch(e=>{console.error(e);process.exit(1)})
