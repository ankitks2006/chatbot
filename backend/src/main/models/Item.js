// const mongoose =require('mongoose')
// const Item = new mongoose.Schema({
//     key:String,
//     solution:String
// })

// // 🔍 Add a compound text index on both 'key' and 'solution'
// ItemSchema.index({ key: 'text', solution: 'text' });
// // Optionally, add weights if you want to prioritize one field:
// // itemSchema.index(
// //   { key: 'text', solution: 'text' },
// //   { weights: { key: 5, solution: 1 }, name: 'TextIndexWithWeights' }
// // );
// module.exports=mongoose.model('Item',Item)
const mongoose = require('mongoose');
const { Schema } = mongoose;  // ← Destructure Schema from mongoose

const itemSchema = new Schema({
  key: String,
  solution: String
});
itemSchema.index({ key: 'text' });
// 🔍 Add a text index on both fields
itemSchema.index({ solution: 'text' });

module.exports = mongoose.model('Item', itemSchema);
