const fs = require('fs');
const protobuf = require('protobufjs');
const xml2js = require('xml2js');

const employees = [];
for (let i = 0; i < 1000; i++) { // Generating 1000 employees to have significant data
    employees.push({
        id: String(i),
        name: `Employee_${i}`,
        salary: String(50000 + i)
    });
}

const employeeList = { employees: employees };

async function run() {
    console.log("--- Serialization Comparison (JSON vs XML vs Protobuf) ---");

    // 1. JSON
    const jsonStart = Date.now();
    const jsonString = JSON.stringify(employeeList);
    const jsonEnd = Date.now();
    fs.writeFileSync('employees.json', jsonString);
    const jsonSize = fs.statSync('employees.json').size;
    console.log(`JSON: Size = ${jsonSize} bytes, Encode Time = ${jsonEnd - jsonStart} ms`);

    // 2. XML
    const builder = new xml2js.Builder();
    const xmlStart = Date.now();
    const xmlString = builder.buildObject(employeeList);
    const xmlEnd = Date.now();
    fs.writeFileSync('employees.xml', xmlString);
    const xmlSize = fs.statSync('employees.xml').size;
    console.log(`XML:  Size = ${xmlSize} bytes, Encode Time = ${xmlEnd - xmlStart} ms`);

    // 3. Protobuf
    const root = await protobuf.load("proto/employee.proto");
    const EmployeeList = root.lookupType("EmployeeList");

    const protoStart = Date.now();
    const message = EmployeeList.create(employeeList);
    const buffer = EmployeeList.encode(message).finish();
    const protoEnd = Date.now();

    fs.writeFileSync('employees.bin', buffer);
    const protoSize = fs.statSync('employees.bin').size;
    console.log(`Proto: Size = ${protoSize} bytes, Encode Time = ${protoEnd - protoStart} ms`);

    // Comparison
    console.log("\n--- Summary ---");
    console.log(`Protobuf is ${(jsonSize / protoSize).toFixed(2)}x smaller than JSON`);
    console.log(`Protobuf is ${(xmlSize / protoSize).toFixed(2)}x smaller than XML`);
}

run().catch(err => console.error(err));
