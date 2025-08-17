db = db.getSiblingDB('sampledb');
db.createCollection('hello');
db.hello.insertOne({ message: 'MongoDB up and running!' });
