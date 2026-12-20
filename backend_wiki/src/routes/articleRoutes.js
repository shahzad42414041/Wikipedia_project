const router = require('express').Router();
const c = require('../controller/articleController');
const { protect, adminOnly } = require('../middlewares/auth');

router.get('/', c.list);
router.get('/titles', c.titles);
router.get('/categories', c.categories);
router.get('/random', c.random);
router.get('/featured', c.featured);
router.get('/recent', c.recent);
router.get('/:key', c.get);
router.post('/', protect, adminOnly, c.create);
router.put('/:id', protect, adminOnly, c.update);
router.delete('/:id', protect, adminOnly, c.remove);
module.exports = router;
