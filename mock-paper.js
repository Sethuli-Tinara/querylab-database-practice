// Original practice questions using the supplied mock reference sheet.
const MOCK_ROWS = {
  erd: [
    ["Which column uniquely identifies a department?", "deptNo", "dName", "dLoc", "createDate", "Dept.deptNo is marked as the primary key."],
    ["Which Emp column references Dept?", "deptNo", "empId", "mgrId", "position", "Emp.deptNo is a foreign key to Dept.deptNo."],
    ["How many departments can an employee belong to in this diagram?", "Zero or one", "Exactly one", "One or many", "Zero or many", "The Dept end has minimum 0 and maximum 1."],
    ["How many devices can one employee be allocated?", "Zero or many", "Exactly one", "Zero or one", "At least one", "The Device end has cardinality 0..*."],
    ["How many employees must each device reference?", "Exactly one", "Zero or one", "Zero or many", "At least two", "The Emp end of the allocation relationship is 1..1."],
    ["Which foreign key represents the recursive management relationship?", "Emp.mgrId", "Device.empId", "Dept.deptNo", "Emp.deptNo", "mgrId refers back to an employee's empId."],
    ["Which reference is represented by Device.empId?", "Emp.empId", "Dept.deptNo", "Emp.mgrId as a primary key", "Device.deviceNo", "Device.empId identifies the employee allocated the device."],
    ["Which statement creates the department reference in Emp?", "FOREIGN KEY (deptNo) REFERENCES Dept(deptNo)", "FOREIGN KEY (empId) REFERENCES Dept(dName)", "PRIMARY KEY (deptNo) REFERENCES Dept(deptNo)", "FOREIGN KEY (deptNo) REFERENCES Device(deviceNo)", "The referencing and referenced columns are both deptNo."],
    ["Which field belongs to Device rather than Emp?", "devicePurchDate", "hireDate", "commPct", "email", "The device purchase date is an attribute of Device."],
    ["Which SQL join lists employees with their department names while retaining unassigned employees?", "FROM Emp e LEFT JOIN Dept d ON e.deptNo = d.deptNo", "FROM Emp e INNER JOIN Dept d ON e.deptNo = d.deptNo", "FROM Dept d LEFT JOIN Emp e ON e.deptNo = d.deptNo", "FROM Emp e CROSS JOIN Dept d", "A left join preserves every employee row."],
    ["Which query counts devices per employee, including employees with none?", "SELECT e.empId, COUNT(d.deviceNo) FROM Emp e LEFT JOIN Device d ON e.empId = d.empId GROUP BY e.empId", "SELECT e.empId, COUNT(*) FROM Emp e INNER JOIN Device d ON e.empId = d.empId GROUP BY e.empId", "SELECT empId, COUNT(*) FROM Device GROUP BY empId", "SELECT COUNT(deviceNo) FROM Device", "The left join retains employees without devices and COUNT(d.deviceNo) returns zero for them."],
    ["Which condition joins an employee e to their manager m?", "e.mgrId = m.empId", "e.empId = m.mgrId", "e.deptNo = m.empId", "e.mgrId = m.deptNo", "The employee's manager foreign key points to the manager's employee ID."]
  ],
  mongo: [
    ["Which filter finds all fiction books?", '{ genre: "fiction" }', '{ title: "fiction" }', '{ genre: { $gt: "fiction" } }', '{ _id: "fiction" }', "The genre field contains the value fiction."],
    ["Which filter finds books with no available copies?", '{ "copies.available": 0 }', '{ copies: 0 }', '{ "copies.onLoan": 0 }', '{ available: { $exists: false } }', "Dot notation accesses the nested available field."],
    ["Which filter matches books that have an ebook format?", '{ formats: "ebook" }', '{ formats: { $size: "ebook" } }', '{ format: "ebook" }', '{ formats: { $gt: 2 } }', "Equality against an array field can match an individual element."],
    ["Which query returns only titles and authors, excluding the ID?", 'db.books.find({}, { title: 1, author: 1, _id: 0 })', 'db.books.find({}, { title: 0, author: 0 })', 'db.books.find({ title: 1, author: 1 })', 'db.books.find({}, { _id: 1 })', "An inclusion projection selects title and author and explicitly excludes _id."],
    ["Which filter selects books published after 2000?", '{ year: { $gt: 2000 } }', '{ year: { $lt: 2000 } }', '{ year: 2000 }', '{ year: { $gte: 1999 } }', "$gt is a strict greater-than comparison."],
    ["Which query sorts books by year from newest to oldest?", 'db.books.find({}).sort({ year: -1 })', 'db.books.find({}).sort({ year: 1 })', 'db.books.find({ year: -1 })', 'db.books.find({}).sort({ title: 1 })', "A sort direction of -1 means descending."],
    ["In the reference collection, how many documents have genre science?", "3", "2", "4", "9", "bk201, bk202 and bk203 have genre science."],
    ["Which query counts books with more than two available copies?", 'db.books.countDocuments({ "copies.available": { $gt: 2 } })', 'db.books.countDocuments({ copies: { $gt: 2 } })', 'db.books.countDocuments({ "copies.onLoan": 2 })', 'db.books.countDocuments({ "copies.available": 2 })', "The nested field is filtered with $gt: 2."],
    ["Which update adds one available copy to bk102?", 'db.books.updateOne({ _id: "bk102" }, { $inc: { "copies.available": 1 } })', 'db.books.updateOne({ _id: "bk102" }, { $set: { copies: 1 } })', 'db.books.deleteOne({ _id: "bk102" })', 'db.books.updateOne({ _id: "bk102" }, { $inc: { year: 1 } })', "$inc increments the specified nested numeric field."],
    ["Which pipeline stage groups documents by genre and counts them?", '{ $group: { _id: "$genre", total: { $sum: 1 } } }', '{ $match: { genre: "$genre" } }', '{ $sort: { genre: 1 } }', '{ $project: { genre: 1 } }', "Grouping on $genre creates one group per genre and $sum: 1 counts documents."],
    ["Which filter finds history books with at least two copies on loan?", '{ genre: "history", "copies.onLoan": { $gte: 2 } }', '{ genre: "history", "copies.available": { $lt: 2 } }', '{ genre: "history", "copies.onLoan": { $lt: 2 } }', '{ genre: "science", "copies.onLoan": 2 }', "Fields in the same filter are combined with an implicit AND."],
    ["Which operator adds ebook to a formats array without creating a duplicate?", "$addToSet", "$push", "$inc", "$unset", "$addToSet adds an element only if it is not already present."]
  ]
};
const MOCK_QUESTIONS = Object.entries(MOCK_ROWS).flatMap(([reference, rows]) =>
  rows.map((row, index) => ({
    id: "mock-" + reference + "-" + index,
    topic: reference === "erd" ? "mapping" : "mongo",
    reference, question: row[0], correct: row[1], options: row.slice(1, 5), explanation: row[5]
  }))
);
