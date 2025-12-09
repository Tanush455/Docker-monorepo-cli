import express, { Request, Response } from 'express';
import {prisma} from '@repo/db/client'
const app = express();
const port = 3000;

app.use(express.json());

interface Todo {
  id: number;
  task: string;
  done: boolean;
}


app.get('/todos', async(req: Request, res: Response) => {
    const todos = await prisma.todo.findMany();
  res.json(todos);
});

app.get('/todos/:id', async(req: Request, res: Response) => {
  const id = req.params.id;
  const todo = await prisma.todo.findMany({
    where:{
        id: id
    }
  });

  if (!todo) {
    return res.status(404).send('Todo not found');
  }
  res.json(todo);
});

app.post('/todos', async(req: Request, res: Response) => {

  if (!req.body.text) {
    return res.status(400).send('Todo text is required');
  }
  const newTodo = await prisma.todo.create({
    data:{
        task:req.body.task,
        done: false,
        userId: '1'
    }
  })
  res.status(201).json(newTodo);
});

app.put('/todos/:id', async(req: Request, res: Response) => {
  const todo = await prisma.todo.findMany({
    where:{
        id:req.params.id
    }
  });
  if (!todo) {
    return res.status(404).send('Todo not found');
  }
  const updatedTodo = await prisma.todo.update({
    where:{
        id:req.params.id
    },
    data:{
        task: req.body.task,
        done: true
    }
  });
  res.json(updatedTodo);
});

app.delete('/todos/:id', async(req: Request, res: Response) => {
  const index = req.params.id;
  
  const todo = await prisma.todo.deleteMany({where:{id:index}})
  res.status(201).json({
    message: "deleted"
  });
});


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
