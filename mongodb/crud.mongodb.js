use("Cruddb");


// db.courses.insertOne({
//     name:"shahid",
//     age:18
// })

// let a=db.courses.find({age:18});
// console.log(a);

// db.courses.updateOne({age:18},{$set:{age:100}})


db.courses.deleteOne({age:100})