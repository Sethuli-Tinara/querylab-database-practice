// Original practice questions based on the topics in the supplied study archive.
// Each row contains a question, the correct answer, three distractors and an explanation.
const TOPICS = [
  { id: "erd", name: "ER diagrams", short: "Entities, attributes and relationships", color: "#8164e8", tint: "#f0eaff", icon: "network", rows: [
    ["What does an entity represent in an ER diagram?", "A distinguishable object or concept", "A single SQL statement", "A physical disk", "A query result column only", "An entity is something the database records information about, such as an employee."],
    ["Which attribute could uniquely identify a student?", "StudentID", "FirstName", "CourseName", "City", "A student ID can be assigned uniquely even when names are shared."],
    ["A department employs many employees, and each employee belongs to one department. What is the relationship?", "One-to-many", "Many-to-many", "One-to-one", "Zero-to-zero", "One department can be associated with multiple employees."],
    ["What does a multivalued attribute describe?", "An attribute that can have several values per entity", "An attribute that must be numeric", "An attribute with no name", "A relationship between three entities", "An employee may have several phone numbers."],
    ["What is a composite attribute?", "An attribute that can be divided into meaningful parts", "A key made only of numbers", "An attribute shared by every entity", "An attribute stored in a separate database", "An address can be divided into street, city and postcode."],
    ["What does total participation mean?", "Every entity instance must participate in the relationship", "Every attribute must be a key", "Every relationship is one-to-one", "Every entity has the same attributes", "Total participation means the minimum participation is one."],
    ["A student can enrol on many modules and a module can have many students. What cardinality applies?", "Many-to-many", " One-to-one", "One-to-many only", "Many-to-one only", "Both sides can have multiple related instances."],
    ["What distinguishes a weak entity in a conceptual ER model?", "It relies on an owner entity for identification", "It cannot have attributes", "It has no relationships", "It must have a globally unique name", "A weak entity is identified using its owner key together with a partial key."],
    ["Which example is a derived attribute?", "Age calculated from date of birth", "A stored date of birth", "A student identifier", "A stored surname", "A derived value can be calculated from other data."],
    ["What does a relationship describe?", "An association between entity instances", "The storage size of a table", "A list of SQL keywords", "An individual data type", "A relationship connects instances, such as a customer placing an order."],
    ["What is a recursive relationship?", "A relationship between instances of the same entity type", "A relationship with no entities", "A relationship between two databases only", "A relationship that must be many-to-many", "An employee may supervise another employee."],
    ["In min–max notation, what does (0, 1) indicate?", "Participation is optional and at most one", "Exactly one participation", "At least one, with no maximum", "Exactly zero participations", "The minimum is zero and the maximum is one."]
  ]},
  { id: "mapping", name: "Relational mapping", short: "Keys, constraints and normalisation", color: "#168a83", tint: "#e1f5ef", icon: "layers", rows: [
    ["How is a many-to-many relationship usually mapped to relations?", "Create an associative table with foreign keys to both tables", "Put all values into one text column", "Delete one of the entities", "Use only a unique name column", "An associative table represents each link between the two entities."],
    ["Where does the foreign key usually go for a one-to-many relationship?", "On the many side, referencing the one side", "Only on the one side", "In a separate database", "In every non-key column", "Each row on the many side can reference its parent row."],
    ["What does a primary key enforce?", "Unique, non-null identification of each row", "That every column is numeric", "That all rows have the same value", "That a table has no foreign keys", "A primary key uniquely identifies rows and cannot contain nulls."],
    ["In the Emp table, deptNo references Dept.deptNo. What is Emp.deptNo?", "A foreign key", "The primary key of Emp", "A derived attribute", "A table name", "The foreign key links employees to departments."],
    ["How can a multivalued phone attribute be represented relationally?", "Create a separate table with the owner key and phone value", "Store all phone numbers in one comma-separated field", "Make a new column for every possible phone", "Discard all but the first phone", "A separate relation allows one row per phone value."],
    ["What is a candidate key?", "A minimal set of attributes that uniquely identifies a row", "Any column with repeated values", "A key that must contain every column", "A foreign key with no reference", "A candidate key is unique and has no unnecessary attributes."],
    ["What is the main requirement of first normal form in introductory relational design?", "Each attribute value is atomic in its domain", "Every table has exactly two columns", "Every foreign key is unique", "All tables have one row", "First normal form avoids repeating groups and multivalued cells."],
    ["A table has key (StudentID, ModuleID), and StudentName depends only on StudentID. Which issue occurs?", "A partial dependency", "A transitive dependency only", "A missing data type", "A duplicate primary key", "A non-key attribute depends on only part of the composite key."],
    ["What is a transitive dependency example?", "EmployeeID determines DeptID, which determines DeptName", "EmployeeID determines EmployeeID", "A key determines its own component", "Two unrelated columns happen to match", "DeptName depends on the employee key through DeptID."],
    ["What does a UNIQUE constraint on email generally prevent?", "Duplicate non-null email values", "All null values in every column", "Updates to the table", "Foreign key references", "UNIQUE enforces uniqueness, with null handling depending on the database system."],
    ["How can a one-to-one relationship be enforced with a foreign key?", "Add a UNIQUE constraint to the referencing foreign key", "Make the foreign key accept duplicates", "Remove the referenced key", "Add an unrelated index only", "A unique foreign key prevents multiple rows from referencing the same parent."],
    ["What does referential integrity require for a non-null foreign key?", "Its value matches a referenced key", "Its value is always positive", "Its value equals the row number", "It must be a string", "A non-null reference must point to an existing referenced row."]
  ]},
  { id: "sql", name: "SQL essentials", short: "SELECT, filters and sorting", color: "#337cc5", tint: "#e5f1ff", icon: "terminal", rows: [
    ["Which query returns all columns from Emp?", "SELECT * FROM Emp;", "SELECT Emp FROM *;", "GET ALL FROM Emp;", "SHOW * IN Emp;", "The asterisk selects all columns from the named table."],
    ["Which clause filters rows before grouping?", "WHERE", "ORDER BY", "SELECT", "GROUP BY", "WHERE applies a condition to individual rows."],
    ["How do you sort salary from highest to lowest?", "ORDER BY salary DESC", "ORDER BY salary ASC", "SORT salary HIGH", "GROUP BY salary DESC", "DESC specifies descending order."],
    ["Which condition finds employees with no commission value?", "commPct IS NULL", "commPct = NULL", "commPct = 0", "commPct IS EMPTY", "SQL uses IS NULL to test for a missing value."],
    ["Which condition selects salaries from 4000 through 5000 inclusive?", "salary BETWEEN 4000 AND 5000", "salary > 4000 AND salary < 5000", "salary IN (4000, 5000)", "salary = 4000 OR 5000", "BETWEEN includes both endpoints."],
    ["What does SELECT DISTINCT position return?", "Each different position once", "Only positions occurring once", "All rows sorted by position", "The number of positions", "DISTINCT removes duplicate result rows."],
    ["Which LIKE pattern matches names beginning with J?", "LIKE 'J%'", "LIKE '%J'", "LIKE '_J'", "LIKE 'J_'", "The percent wildcard matches zero or more characters."],
    ["What does the underscore mean in a LIKE pattern?", "Exactly one character", "Any number of characters", "A space only", "A numeric digit only", "The underscore matches one character."],
    ["Which query selects employees in department 10 or 20?", "SELECT * FROM Emp WHERE deptNo IN (10, 20);", "SELECT * FROM Emp WHERE deptNo = (10, 20);", "SELECT * FROM Emp GROUP BY 10, 20;", "SELECT * FROM Emp WHERE deptNo AND 10 AND 20;", "IN checks whether a value matches any item in the list."],
    ["What is the purpose of AS in SELECT salary AS pay?", "Give the output column an alias", "Change the stored column name permanently", "Filter salary values", "Create a new table", "An alias changes the name used in the result."],
    ["Which condition requires both salary > 4000 and deptNo = 10 to be true?", "salary > 4000 AND deptNo = 10", "salary > 4000 OR deptNo = 10", "salary > 4000 NOT deptNo = 10", "salary > 4000 + deptNo = 10", "AND requires both conditions to be true."],
    ["Which statement adds a new row to Dept?", "INSERT INTO Dept (deptNo, dName, dLoc) VALUES (60, 'Analytics', 'London');", "UPDATE Dept ADD (60, 'Analytics', 'London');", "SELECT INTO Dept VALUES (60);", "ALTER Dept INSERT 60;", "INSERT INTO adds rows using the listed columns and values."]
  ]},
  { id: "joins", name: "SQL joins", short: "Inner, outer and self joins", color: "#b37222", tint: "#fff0d9", icon: "join", rows: [
    ["What does an INNER JOIN return?", "Rows with matching values on both sides", "Every row from the left table", "Every possible pair of rows", "Only rows without matches", "An inner join keeps pairs satisfying the join condition."],
    ["Which join retains every department even if it has no employees?", "Dept LEFT JOIN Emp ON Dept.deptNo = Emp.deptNo", "Dept INNER JOIN Emp ON Dept.deptNo = Emp.deptNo", "Emp LEFT JOIN Dept ON Dept.deptNo = Emp.deptNo", "Dept CROSS JOIN Emp", "A left join preserves all rows from the left table."],
    ["In a left join, what appears in right-side columns when no match exists?", "NULL", "Zero in every column", "An empty table", "The previous row's values", "Unmatched right-side columns are null-extended."],
    ["What does a CROSS JOIN produce for tables with 3 and 4 rows?", "12 rows", "7 rows", "4 rows", "1 row", "A cross join returns the Cartesian product, 3 × 4."],
    ["Which condition correctly joins Emp e to Dept d?", "ON e.deptNo = d.deptNo", "ON e.empId = d.dName", "ON e.salary = d.deptNo", "ON e.fName = d.dLoc", "The employee department foreign key matches the department key."],
    ["How can a self join be written?", "Join a table to itself using different aliases", "Join a table without a FROM clause", "Use only a CROSS JOIN", "Use two different databases", "Aliases let you distinguish two uses of the same table."],
    ["Which join preserves unmatched rows from both tables?", "FULL OUTER JOIN", "INNER JOIN", "CROSS JOIN", "SELF JOIN", "A full outer join includes matched and unmatched rows from both sides."],
    ["After Dept LEFT JOIN Emp, how can you find departments with no matching employee?", "WHERE Emp.empId IS NULL", "WHERE Emp.empId = NULL", "WHERE Dept.deptNo IS NOT NULL", "WHERE Emp.empId > 0", "The employee primary key is non-null in real employee rows, so null identifies unmatched rows."],
    ["What does an unfiltered Cartesian product contain?", "Each row paired with every row on the other side", "Only rows with matching keys", "Only the first row from each table", "Only rows without matches", "A Cartesian product combines every pair of rows."],
    ["A department has three matching employees. How many rows does their inner join produce for that department?", "3", "1", "2", "0", "The department row appears once for each matching employee."],
    ["Why qualify a column as e.deptNo in a join?", "To identify the table alias the column belongs to", "To turn it into a number", "To sort the results automatically", "To remove duplicate rows", "Qualification disambiguates columns with the same name."],
    ["What can a WHERE filter on the right table do after a LEFT JOIN?", "Remove unmatched rows if the condition rejects NULL", "Always preserve all left rows", "Automatically convert values to text", "Create additional matching rows", "A predicate such as Emp.salary > 4000 rejects null-extended rows."]
  ]},
  { id: "advanced", name: "Aggregates & subqueries", short: "GROUP BY, HAVING and nested queries", color: "#bb5485", tint: "#fce7f1", icon: "chart", rows: [
    ["What does COUNT(*) count?", "Rows in the result or group", "Only non-null salaries", "Distinct column names", "The number of tables", "COUNT(*) includes rows regardless of null values in individual columns."],
    ["What does COUNT(commPct) count?", "Non-null commission values", "All employee rows including null commissions", "Only zero commissions", "Distinct departments", "COUNT(column) ignores null values."],
    ["Which clause filters groups after aggregation?", "HAVING", "WHERE", "ORDER BY", "DISTINCT", "HAVING applies conditions to groups."],
    ["Which expression calculates the mean salary?", "AVG(salary)", "SUM(salary)", "COUNT(salary)", "MAX(salary)", "AVG returns the arithmetic mean of non-null values."],
    ["Which query groups employees by department?", "SELECT deptNo, COUNT(*) FROM Emp GROUP BY deptNo;", "SELECT deptNo FROM Emp ORDER BY COUNT(*);", "SELECT COUNT(*) FROM Emp WHERE deptNo;", "SELECT * FROM Emp GROUP BY salary;", "GROUP BY deptNo creates one group per department value."],
    ["Which query finds employees earning above the overall average?", "SELECT * FROM Emp WHERE salary > (SELECT AVG(salary) FROM Emp);", "SELECT * FROM Emp WHERE salary > COUNT(*);", "SELECT AVG(salary) FROM Emp;", "SELECT * FROM Emp ORDER BY salary ASC;", "The scalar subquery calculates the overall mean for comparison."],
    ["What does SUM(salary) return for a group?", "The total of non-null salaries", "The number of salaries", "The largest salary", "The average salary", "SUM adds the non-null numeric values."],
    ["What does EXISTS test?", "Whether a subquery returns at least one row", "Whether every value is positive", "Whether a table has a primary key", "Whether a subquery returns exactly one column", "EXISTS is true if the subquery produces any row."],
    ["What is a correlated subquery?", "A subquery that refers to a value from the outer query", "A subquery with no SELECT", "A query that always returns one row", "A query without tables", "A correlated subquery depends on the current outer row."],
    ["Which clause selects departments with more than five employees?", "HAVING COUNT(*) > 5", "WHERE COUNT(*) > 5", "ORDER BY COUNT(*) > 5", "GROUP BY COUNT(*) > 5", "HAVING can filter groups using an aggregate."],
    ["What does MAX(salary) return?", "The greatest non-null salary", "The number of employees", "The sum of salaries", "The first salary inserted", "MAX finds the largest value in the group."],
    ["What is a risk of NOT IN when the subquery contains NULL?", "The comparison can become unknown and exclude rows", "It always returns all rows", "It automatically ignores every NULL", "It changes the subquery into a join", "SQL three-valued logic can make NOT IN unknown when the list contains null."]
  ]},
  { id: "mongo", name: "MongoDB & JSON", short: "Documents, arrays and queries", color: "#59863c", tint: "#eaf4dc", icon: "braces", rows: [
    ["What is a MongoDB collection made up of?", "Documents", "SQL joins", "Only scalar values", "Database indexes only", "A collection groups BSON documents."],
    ["Which JSON value represents an array?", "[\"SQL\", \"MongoDB\"]", "{\"name\": \"SQL\"}", "\"SQL\"", "42", "Square brackets enclose an ordered list of values."],
    ["Which MongoDB filter finds products with price greater than 50?", "{ price: { $gt: 50 } }", "{ price: { $lt: 50 } }", "{ price: 50 }", "{ price: { $eq: 50 } }", "$gt means greater than."],
    ["How do you refer to the nested London stock field in a query?", "\"stock.london\"", "\"stock->london\"", "\"stock/london\"", "\"london[stock]\"", "MongoDB uses dot notation for embedded fields."],
    ["Which filter matches documents whose tags array contains \"audio\"?", "{ tags: \"audio\" }", "{ tags: { $size: \"audio\" } }", "{ tags: { $gt: \"audio\" } }", "{ audio: tags }", "Equality on an array field can match an element of that array."],
    ["What does $set do in an update?", "Sets the value of specified fields", "Deletes the whole collection", "Counts documents", "Sorts documents", "$set updates or adds specified fields."],
    ["Which operator checks that a field exists?", "$exists", "$size", "$sum", "$sort", "$exists tests for field presence, including fields with null values."],
    ["What is the usual purpose of _id?", "Uniquely identify a document in a collection", "Store the collection name", "Define a SQL foreign key", "Sort every field automatically", "_id is the document's unique identifier."],
    ["Which method returns documents matching a filter in mongosh?", "db.products.find({ category: \"audio\" })", "db.products.deleteMany({ category: \"audio\" })", "db.products.insertOne({ category: \"audio\" })", "db.products.drop()", "find returns a cursor over matching documents."],
    ["Which projection includes name and price while excluding _id?", "{ name: 1, price: 1, _id: 0 }", "{ name: 0, price: 0, _id: 1 }", "{ name: 1, price: 0 }", "{ $sort: 1 }", "An inclusion projection uses 1 for fields to return and can exclude _id."],
    ["In the supplied product data, how much Manchester stock does Mouse have?", "0", "40", "18", "12", "The Mouse document has stock.manchester set to 0."],
    ["Which aggregation stage filters documents?", "$match", "$sort", "$group", "$project", "$match filters documents using a query condition."]
  ]}
];
const QUESTIONS = TOPICS.flatMap(topic => topic.rows.map((row, index) => ({
  id: topic.id + "-" + index, topic: topic.id, question: row[0],
  correct: row[1].trim(), options: row.slice(1, 5).map(x => x.trim()), explanation: row[5]
})));
