use('sigma');
db.getCollection('courses').insertMany(
    [
        {
          "name": "Ayesha",
          "age": 22
        },
        {
          "name": "Zain",
          "age": 25
        },
        {
          "name": "Fatima",
          "age": 19
        },
        {
          "name": "Ali",
          "age": 21
        },
        {
          "name": "Sara",
          "age": 24
        },
        {
          "name": "Omar",
          "age": 23
        },
        {
          "name": "Maya",
          "age": 20
        },
        {
          "name": "Hassan",
          "age": 26
        },
        {
          "name": "Kiran",
          "age": 27
        },
        {
          "name": "Imran",
          "age": 30
        }
      ]
);
console.log("done writing");
