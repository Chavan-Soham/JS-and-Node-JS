import fs from 'fs'

function csvToJson(file) {
    fs.readFile(file, "utf-8", (err, data)=>{
        if (err) {
            console.log(err)
        }
        else{
            let splittedData = data.split('\n')
            let keys = splittedData[0].split(',')
            let obj = {}
            for (let i = 1; i < splittedData.length; i++) {
                
            }
        }
    })
}

csvToJson('./naukri_jobs_detailed.csv')