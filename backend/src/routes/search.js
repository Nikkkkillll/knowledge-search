const express = require('express');
const { MeiliSearch } = require('meilisearch');

const router = express.Router();
const meili = new MeiliSearch({ host: process.env.MEILI_HOST, apiKey: process.env.MEILI_KEY });
const indexName = process.env.MEILI_INDEX || 'documents';

router.get('/', async (req, res) => {
  try {
    const { q = '', project, department, type, page = 1, limit = 10 } = req.query;
    const index = meili.index(indexName);

    // build filters
    const filters = [];
    if (project) filters.push(`project = "${project}"`);
    if (department) filters.push(`department = "${department}"`);
    if (type) filters.push(`type = "${type}"`);
    const filterStr = filters.length ? filters.join(' AND ') : undefined;

    const searchParams = {
      q,
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit),
      filter: filterStr,
      attributesToRetrieve: ['id','filename','storedPath','project','department','type','uploadedAt','mime'],
      highlightPreTag: '<em>',
      highlightPostTag: '</em>',
      attributesToHighlight: ['text']
    };

    const result = await index.search(q || '', searchParams);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
