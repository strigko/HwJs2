'use strict'

function createTaskManager(){
    const tasks = []

    return{
        addTask(title) {
            tasks.push({
                title,
                done: false
            });
        },

        removeTask(title){
            const index = tasks.findIndex(
                task => task.title === title
            );
            if (index !== - 1){
                tasks.splice(index,1);
            }
        },        

        changeStatus(title){
            const task = tasks.find(
                task => task.title === title
            );

            if(task){
                task.done = !task.done
            }
        },

        search(title) {
            return tasks.filter(
                task => task.title.includes(title)
            );
        },

        showAll() {
            console.log(tasks);
        }
    };
}

const manager = createTaskManager();

manager.addTask("Buy coconut");
manager.addTask("Learn new programming language");

manager.changeStatus("Buy coconut");

manager.showAll();

console.log(manager.search("Buy"))
