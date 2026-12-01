// Verify delivered HTML, page roles, migration, structured data and discovery.
import assert from 'node:assert/strict';
const base = process.argv[2] || 'http://127.0.0.1:3100';
const domain = 'https://www.codavo-webstudio.de';
const aiRoutes = ['/','/prozessautomatisierung','/crm-automatisierung','/ki-beratung','/individuelle-ki-loesungen'];
const routes = [...aiRoutes, '/webdesign'];
const pages = new Map();
const titles = new Set();
const html = async path => {
  const response = await fetch(base+path, {headers:{'User-Agent':'Googlebot'}});
  assert.equal(response.status,200,path);
  assert.ok(!response.headers.get('x-robots-tag')?.includes('noindex'),path);
  return response.text();
};
for (const path of routes) {
  const page = await html(path);
  pages.set(path, page);
  assert.equal((page.match(/<h1[ >]/g)||[]).length,1,path);
  const metadataUrl = path === "/" ? domain : domain+path;
  assert.ok(page.includes(`rel="canonical" href="${metadataUrl}"`),path);
  assert.ok(page.includes(`property="og:url" content="${metadataUrl}"`),path);
  assert.ok(!page.match(/name="robots" content="[^"]*noindex/),path);
  assert.ok(page.includes('max-snippet:-1'),path);
  const title = page.match(/<title>(.*?)<\/title>/)[1];
  assert.ok(!titles.has(title),`Duplicate title: ${path}`);
  titles.add(title);
  const blocks = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const nodes = blocks.flatMap(block=>block['@graph']||[block]);
  const ids = nodes.map(node=>node['@id']).filter(Boolean);
  assert.equal(new Set(ids).size,ids.length,`Duplicate structured entities: ${path}`);
  assert.ok(nodes.some(node=>node['@type']==='Service' && node['@id']===domain+path+'#service'),path);
  assert.ok(nodes.some(node=>node['@type']==='WebPage' && node.mainEntity?.['@id']===domain+path+'#service'),path);
  if(path!=='/') {
    const breadcrumb = nodes.find(node=>node['@type']==='BreadcrumbList');
    assert.ok(breadcrumb,path);
    assert.equal(breadcrumb.itemListElement.length,2,path);
    assert.equal(breadcrumb.itemListElement[0].item,domain+'/');
    assert.equal(breadcrumb.itemListElement[1].item,domain+path);
  } else {
    assert.ok(page.includes('Was ist KI-Automatisierung im Unternehmen?'));
    assert.equal(nodes.find(node=>node['@type']==='Service').hasOfferCatalog.itemListElement.length,4);
    assert.ok(page.includes('/og-automatisierung.png'));
  }
  if(path==='/' || path==='/webdesign') {
    const faq = nodes.find(node=>node['@type']==='FAQPage');
    assert.ok(faq?.mainEntity.length > 0,path);
    for (const question of faq.mainEntity) {
      assert.ok(page.includes(question.name),`FAQ question missing: ${path}`);
      assert.ok(page.includes(question.acceptedAnswer.text),`FAQ answer missing: ${path}`);
    }
  }
  assert.ok(!page.includes('href="/automatisierung"'),`Old internal link: ${path}`);
}
assert.match(pages.get('/'), /<h1[^>]*>[^<]*KI-Automatisierung für den industriellen Mittelstand/);
assert.ok(pages.get('/').includes('href="/webdesign"'));
assert.match(pages.get('/webdesign'), /<h1[^>]*>[^<]*Individuelles Webdesign für professionelle Unternehmenswebsites/);
assert.ok(pages.get('/webdesign').includes('Wie Ihre Website zum Wachstumshebel wird'));
for(const path of ['/automatisierung','/digitale-systeme']) {
  const response = await fetch(base+path,{redirect:'manual'});
  assert.equal(response.status,308,path);
  assert.equal(new URL(response.headers.get('location'),base).pathname,'/',path);
}
const queryRedirect = await fetch(base+'/automatisierung?utm_source=regression',{redirect:'manual'});
assert.equal(new URL(queryRedirect.headers.get('location'),base).searchParams.get('utm_source'),'regression');
const sitemap = await (await fetch(base+'/sitemap.xml')).text();
for(const path of routes) assert.ok(sitemap.includes(`<loc>${domain+path}</loc>`),path);
for(const path of ['/automatisierung','/digitale-systeme','/danke']) assert.ok(!sitemap.includes(`<loc>${domain+path}</loc>`),path);
const robots = await (await fetch(base+'/robots.txt')).text();
assert.ok(robots.includes('Allow: /') && robots.includes('Sitemap: '+domain+'/sitemap.xml'));
const contact = await html('/kontakt');assert.ok(contact.includes('Schritt 1 von 7'));
const thanks = await html('/danke');assert.match(thanks,/name="robots" content="[^"]*noindex/);
console.log('SEO/GEO/AEO: AI homepage, webdesign, four AI service pages, unique metadata, canonical/social URLs, linked schema, visible FAQs, 308 redirects with attribution, sitemap, robots and seven-step funnel passed.');
