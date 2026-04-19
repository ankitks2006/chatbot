const Item =require('../models/Item')
exports.Additem = async(req,res)=>{
   const {key,solution}=req.body
   const item = Item({
    key,solution
   })
   await item.save()
   res.status(200).json({message:"item is save"})
}

exports.Search = async (req, res) => {
  const { key } = req.body;
 try {
   if (typeof key !== 'string') {
    return res.status(400).json({ message: 'Search key must be a string' });
  }

  const data = await Item.find(
  { $text: { $search: key } },
  { score: { $meta: 'textScore' }, key: 1,solution: 1  }
).sort({ score: { $meta: 'textScore' } });
console.log(data)
  res.status(200).json({ data });
 } catch (error) {
   res.status(400).json({message:'key not fond'})
 }
};
exports.getdata=async(req,res)=>{
const finddata = await Item.find()
res.status(200).json({finddata})
}
exports.deletdata =async(req,res)=>{
  const {id}=req.params
  const deleted= await Item.findByIdAndDelete(id)
  
  res.status(200).json({message:'deleted',deleted})
}
// exports.edit=async(req,res)=>{
//   const{id}=req.params
//   console.log(id)
//   const update = await Item.findById(id)
//      const updated = update.set(req.body);  
//      console.log(req.body)   
//     await update.save();
//   res.status(200).json({message:'updated'})
// }
// exports.edit = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const item = await Item.findById(id);
//     if (!item) {
//       return res.status(404).json({ message: 'Item not found' });
//     }

//     console.log('req.body:', req.body);

//     item.set(req.body);
//     const saved = await item.save();
//     return res.status(200).json({ message: 'Updated', updated: saved });
//   } catch (err) {
//     console.error(err);
//     return res.status(400).json({ message: err.message });
//   }
// };
exports.edit = async (req, res) => {
  const { id } = req.params;

  try {
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ message: 'Not found' });

    // Method 1: assign all fields in one go
    Object.assign(item, req.body);

    // Or Method 2:
    // item.set(req.body);

    await item.save();

    res.status(200).json({ message: 'Updated', updated: item });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


