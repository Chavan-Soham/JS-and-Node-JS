// write a function or a program that creates a new directory named "logs" and logs a message to a file named "info.log" inside the directory.

// if logs directory does not exist then create a directory with name as logs
// if info.log does not exist exist then create a file named info.log
// write to info.log a message like hello this is info.log file.

import fs from 'fs'
import { fileContents } from './readFileNodejs.js' // this will execute the whole readFileNodejs.js file.
const directoryPath = './logs'
const filePath = './logs/info.log'

if (fs.existsSync(directoryPath)) {
    console.log(`${directoryPath} already exists!`)
}
else{
    fs.mkdirSync(directoryPath)
    if (fs.existsSync(filePath)) {
        console.log(`${filePath} already exists!`)
    }
    else{
        fs.writeFileSync(filePath, "hello this is info.log file.", "utf-8")
    }
}

fileContents(filePath)



