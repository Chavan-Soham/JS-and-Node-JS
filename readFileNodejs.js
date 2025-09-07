// write a function in node js that reads a file called data.txt and logs its contents to the console

import fs from 'fs'


export function fileContents(file){
    fs.readFile(file, "utf-8", (err, data) => {
        if (err) {
            console.log(err)
        }
        else{
            console.log(data)
        }
    })
}

fileContents('./data.txt')