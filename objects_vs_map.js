// all about objects in javascript
// for more info please find objects_vs_map.md file
let s = 'variable'
const obj = {
    name: "Soham",
    1: "Roll number",
    true: "Boolean",
    name: "Soham",
    last_name: 'Faltu',
    [s]: 'ChangedValue or use just variable name or s.valueOf()'
}


obj.newProp = "New prop new value"

obj["newProp2"] = "New prop again with new value"


const newObj = {...obj}
newObj.name = "James"
console.log(obj)
console.log(newObj)


// all about map object in javascript