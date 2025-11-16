const { MeiliSearch } = require('meilisearch');
require('dotenv').config();

(async ()=>{
  const client = new MeiliSearch({ host: process.env.MEILI_HOST, apiKey: process.env.MEILI_KEY });
  const index = client.index(process.env.MEILI_INDEX || 'documents');

  await index.updateAttributesForFaceting(['project','department','type']);
  await index.updateSearchableAttributes(['filename','text','project','department','type']);
  await index.updateDisplayedAttributes(['id','filename','project','department','type','uploadedAt','mime']);
  console.log('Meili configured');
})();
