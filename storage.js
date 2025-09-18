import fs from 'fs/promises';



//Storage
const FILE = 'task.json';


//Load task from File


export const loadTaks =async()=>{

    try{
        //Async Reading file method
        const data =await fs.readFile(FILE,'utf-8')
          // If file is empty, return []
        if (!data.trim()) {
            return [];
        }

        return JSON.parse(data);

    }
    catch (err){
        if (err.code == 'ENOENT') {
            return [];
            
        }
        throw err;
            
    }

}


//save tasks in file

//Note
//We use JsonStringify to convert json to string
//null,2 is used to format the json string with indentation for better readability
//while
//Json.parse is used to convert string back to json object

export const saveTaks =async (task)=>{

try{
    //Async Writing file method
    //Json.stringify convert json to string
    await fs.writeFile(FILE,JSON.stringify(task,null,2))

}
catch(err){
    //Custom Error Message
    throw new Error("Failed to save tasks"); 

}

}



