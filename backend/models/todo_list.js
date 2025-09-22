const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
    task: String,
    done: {
        type: Boolean,
        default: false
    }
});

const todoModel = mongoose.model('Todo', TodoSchema);

module.exports = todoModel;
// End of file: backend/models/todo_list.js