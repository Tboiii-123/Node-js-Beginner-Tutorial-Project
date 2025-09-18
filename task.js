import { loadTaks,saveTaks } from "./storage.js";


//Add a new Task


export const addTaks = async(title)=>{

    if(!title) throw new Error("Task tite required");
    const task =await loadTaks();

    const newTask = { 
         id:Date.now(),

        


        title:title,
        done:false
    };

        task.push(newTask)
        await saveTaks(task);
        console.log(`Task added ${title}`)
}

//List all task


export const listTaks =async()=>{

    const data =await loadTaks();
    //Using the ForEach loop to loop into the array

    data.forEach(t =>{
        console.log(`id: ${t.id} | [${t.done ? "x" : " "}]  ${t.title} `)
    })


    // console.log(data);

}


//Mark a tkas as done

export const MarkDone =async(id)=>{

    const data =await loadTaks();

    const task = data.find(t=> t.id === id);

    if(!task){
        throw new Error("Task not found");
    }
    else{
        task.done =true;
        await saveTaks(data)
        console.log(`Task marked as done:${task.title}`);
    }
}



//Delete Task

//We use filter to remove a data in an array

export const deleteTaks = async(id)=>{


    const data = await loadTaks();
    const task =data.filter(t=> t.id !==id);
     // If length didn’t change → nothing was deleted

    if(task.length == data.length){
        throw new Error("Task not found");
    }
    else{

        await saveTaks(task);
        console.log(`Task ${id} deleted successfully`);
    }
}
