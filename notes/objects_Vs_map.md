# 1. OBJECTS VS MAP IN JAVASCRIPT

1. ## Objects
   - Objects are used to store the data in the structured and organized way to retrieve from it later in the future.
   - There are many ways to create an object in JS
     - Common way is using object literal.
     - Using create() method
   - The keys in an object are always in strings. Even if you enter an key in integer, JS automatically converts it to string.
   - The keys are always unique. If duplicate keys found, then it will consider the last key as the unique key in that object rather the first one declared.
   - It can store values of any primitive and non-primitive types.
   - The naming convention for a key is same as the rules for naming a variable.
     - But to include blank spaces in the key, a single quote or double quote can be used to wrap that key with blank spaces to avoid naming convention errors.
     - Else it will throw *SyntaxError: Unexpected identier*
   - There are 2 main ways to access a property:-
     - use of dot notation
     - use of square brackets. But include a quotes (either single or double) to avoid *SyntaxError: variable not defined*
   - using square brackets, keys can be created like within an object: 
    ```
        // all about objects in javascript
            let s = 'variable'
            const obj = {
                name: "Soham",
                1: "Roll number",
                true: "Boolean",
                name: "Soham",
                last_name: 'Faltu',
                [s]: 'ChangedValue or use just variable name or s.valueOf()'
            }

            console.log(obj)
    ```
    
    - There are many ways to create a property in an object:
      - using obj.propertyName
      - using obj["propertName"]
    - There are many ways to create a method in an object:
      - using function keyword and dot notation OR Bracket notation. Examples to create:
        ```
            myMethod: function(){
                console.log("Method inside JS object created using function keyword")
            }

            obj.myMethod = function(){
                console.log("Method is added to the existing object because this method was not there in that object.")
            }

            obj["myMethod"] = function(){
                console.log("Method is added to the existing object because this method was not there in that object.")
            }
        ```
      - using shorthand method syntax of ES6, means no function keyword like no key just myMethod(){ ... some block of code }
    - If you want to create a copy of an object without pointing to that object's properties in the memory then spread operator can be used.
    - Using spread operator the data inside the existing object does not get modified.
    - to create a copy and want to point to the same object in the memory than simply assign the old obj to new object. Both will point to same object and both's data will get modified.
    - The values of the properties can be extracted using destructing like: const {data1, data2} = obj;

2. ## Map Objects
    - 
    