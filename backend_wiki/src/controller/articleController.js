const Article = require('../models/Article');
const asyncHandler = require('../utils/asyncHandler');

const rx = (s) => new RegExp(String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
const FIELDS = ['title', 'summary', 'image', 'caption', 'infobox', 'body', 'categories', 'references', 'featured'];
const pick = (b) => Object.fromEntries(FIELDS.filter((f) => f in b).map((f) => [f, b[f]]));
const LIST = 'title slug summary image categories updatedAt views featured';

exports.list = asyncHandler(async (req, res) => {
  const { search, category } = req.query;
  const filter = {};
  if (category) filter.categories = category;
  if (search) {
    const r = rx(search);
    filter.$or = [{ title: r }, { summary: r }, { body: r }, { categories: r }];
  }
  res.json(await Article.find(filter).select(LIST).sort({ title: 1 }).limit(500));
});

exports.titles = asyncHandler(async (_req, res) => res.json(await Article.find().select('title slug -_id').sort({ title: 1 })));

exports.categories = asyncHandler(async (_req, res) => {
  const rows = await Article.aggregate([
    { $unwind: '$categories' },
    { $group: { _id: '$categories', count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  res.json(rows.map((r) => ({ name: r._id, count: r.count })));
});

exports.random = asyncHandler(async (_req, res) => {
  const n = await Article.countDocuments();
  if (!n) return res.status(404).json({ message: 'There are no articles yet.' });
  const a = await Article.findOne().skip(Math.floor(Math.random() * n)).select('slug');
  res.json({ slug: a.slug });
});

exports.featured = asyncHandler(async (_req, res) => {
  const list = await Article.find({ featured: true }).sort({ title: 1 });
  const a = list.length ? list[Math.floor(Date.now() / 864e5) % list.length] : await Article.findOne().sort({ createdAt: -1 });
  res.json(a);
});

exports.recent = asyncHandler(async (_req, res) => res.json(await Article.find().select(LIST).sort({ updatedAt: -1 }).limit(8)));

exports.get = asyncHandler(async (req, res) => {
  const key = req.params.key;
  const byId = /^[a-f\d]{24}$/i.test(key);
  const article = byId ? await Article.findById(key) : await Article.findOne({ slug: key });
  if (!article) return res.status(404).json({ message: 'This site does not have an article with this exact name.' });
  if (!byId) await Article.updateOne({ _id: article._id }, { $inc: { views: 1 } }, { timestamps: false });
  const related = await Article.find({ categories: { $in: article.categories }, _id: { $ne: article._id } })
    .select('title slug').sort({ title: 1 }).limit(6);
  res.json({ article, related });
});

exports.create = asyncHandler(async (req, res) => res.status(201).json(await Article.create(pick(req.body))));

exports.update = asyncHandler(async (req, res) => {
  const data = pick(req.body);
  if (data.title) data.slug = Article.slugify(data.title);
  const article = await Article.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  if (!article) return res.status(404).json({ message: 'Article not found.' });
  res.json(article);
});

exports.remove = asyncHandler(async (req, res) => {
  if (!(await Article.findByIdAndDelete(req.params.id))) return res.status(404).json({ message: 'Article not found.' });
  res.json({ ok: true });
});
