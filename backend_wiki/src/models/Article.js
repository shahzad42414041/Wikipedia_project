const mongoose = require('mongoose');

const slugify = (s) => String(s).toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');

const articleSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required.'], trim: true, unique: true },
    slug: { type: String, required: [true, 'Title must contain letters or numbers.'], unique: true },
    summary: { type: String, default: '' },
    image: { type: String, default: '' },
    caption: { type: String, default: '' },
    infobox: [{ _id: false, key: String, value: String }],
    body: { type: String, default: '' },
    categories: [{ type: String, trim: true }],
    references: [String],
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

articleSchema.pre('validate', function () {
  if (this.title) this.slug = slugify(this.title);
});
articleSchema.statics.slugify = slugify;

module.exports = mongoose.model('Article', articleSchema);
