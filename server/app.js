const express = require('express');
const morgan = require('morgan');

const app = express();

app.use(morgan("dev"))// add your code here
app.use(express.json())

let mockData = [
    {
        todoItemId: 0,
        name: 'an item',
        priority: 3,
        completed: false
    },
    {
        todoItemId: 1,
        name: 'another item',
        priority: 2,
        completed: false
    },
    {
        todoItemId: 2,
        name: 'a done item',
        priority: 1,
        completed: true
    }
];


app.get("/", (req, res) => {
    res.status(200).send({ status: "ok" })
})

app.get("/api/todoItems", (req, res) => {

    res.json(mockData)
})

app.post("/api/todoItems", (req, res) => {
    let body = req.body
    
    let mockData = []
    let newId = mockData.length
   

    const newItem = {
        todoItemId: newId,
        name: body.name,
        priority: body.priority, 
        completed: body.completed
    };

    mockData.push(newItem)

    res.status(201).json(newItem)
})

app.delete("/api/TodoItems/:number", (req, res) => {
    let id = parseInt(req.params.number);
    let index = mockData.findIndex(item => item.todoItemId === id);

    if (index === -1) {
        return res.status(404).json({ message: "Item not found" });
    }

    const deletedItem = mockData.splice(index, 1)[0];

    res.status(200).json(deletedItem);
});

app.get("/api/TodoItems/:id", (req, res) => {
    let ids = parseInt(req.params.id)
    let findId = mockData.find(item => item.todoItemId === ids);

    res.status(200).json(findId);
})

module.exports = app;
