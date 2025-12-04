import express from 'express';
import cors from 'mongoose';
import mongoose from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(() => console.log('MongoDB connection failed'));

    //model
    const Todo = mongoose.model('Todo', new mongoose.Schema({
        text: String,
    }));
    app.get('/todos', async (req, res) => {
        res.json(Todo.find());
    });
    app.post('/todos', async (req, res) => {
        const todo = await Todo.create({ text: req.body.text });
        res.json(todo);
    });

    app.delete('/todos/:id', async (req, res) => {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({ message: 'Todo deleted' });
    } );

    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
    });