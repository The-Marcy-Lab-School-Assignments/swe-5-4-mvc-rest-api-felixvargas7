# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use exact terms and concepts from the lesson.

Your responses will each be evaluated out of 3 points for writing quality and 3 points for technical accuracy (6 points per question, 30 points total).

---

## Question 1 — REST Principles

The Todo Tracker API is a **RESTful** API. Identify at least **3 specific design decisions** in the API that make it RESTful, and explain what each one communicates to a client developer. Consider the URL structure, HTTP methods, and status codes used.

**Your answer here**:
The **RESTful** API Todo Tracker utilizes endpoints URLs that describe resources, not action. `/api/todos` and `/api/todos/:id` showcase what is being acted on (resource), not the action itself (eg. `/api/getTodo`, `/api/deleteTodo`). The client developer is able to see exactly which resource they're working with.

The **HTTP Methods** are communicating the intended action, using GET to show read a task, POST to create a task, PATCH to update a task, DELETE to remove a task. The URL stays the same, and the method itself describes the operation.

The **status codes** are proper and semantic, each code correlates with the corresponding status. For example, `201` signals something was created, `204` signals success with no content returned, `400` signals to the client that bad input was send, and finally `404` signals that the resource the client request doesn't exist.

These three conventions show a client developer that this API behavior is predictable, and they can use the API without reading documentation for endpoints.

## Question 2 — Separation of Concerns

What problem is caused by mixing data logic and request/response logic in a single file? What does separating them into a model and controller enable? Be specific about what gets harder and what gets easier.

**Your answer here**:
When we mix data logic and request/response logic, our code starts becoming tightly coupled. When the code begins to scale, it becomes a lot more difficult to locate where bugs occur, as well as making code in general hard to read, test and maintain. Separating both of these logics in a model and controller, means the model can be tested for data handling, and the controller is able to have only one specific job of parsing requests and sending responses. If you later in development swap from in-memory array to a database, the model is the part that changes, and the controllers are untouched.

---

## Question 3 — Request Lifecycle

Walk through what happens, step by step, when the user clicks a checkbox to toggle a todo's `isDone` field. Name each file and function in your MVC structure that gets involved, in the order it runs, and describe what it does.

**Your answer here**:
When a user clicks a checkbox to toggle a todo's `isDone` field, the user sends a `PATCH` request to the server route `/api/todos/:id` along with `{ isDone: true}` in the body. The request is received, and processed through middleware first, with `logRoutes` logging the method and URL. `express.json()` parses the request body, and then the request matches the `app.patch("/api/todos/:id", todoControllers.updateTodo) route registration in `index.js`. The controller reads `req.params.id`, converts to a number, and then calls the `todoModel.update(id, req.body)`. Inside `todoModel.js`, `update()`finds the matching todo in the array, applies the changes utilizing the`Object.assign`, and the copy of the updated todo is returned. Going back to the controller, if the model returned `null`, a `404`is sent. Otherwise, it sends a`200` with the updated todo as JSON, which the frontend then uses to re-render the checkbox.

---

## Question 4 — Code Sorting

Below is a `createTodo` function that does everything in one place. For each numbered line, identify whether it belongs in the **model** or the **controller**, and explain why.

```js
const createTodo = (req, res) => {
  /* 1 */ const { task } = req.body;
  /* 2 */ if (!task)
    return res.status(400).send({ message: "task is required" });
  /* 3 */ const newTodo = { id: getId(), task, isDone: false };
  /* 4 */ todos.push(newTodo);
  /* 5 */ res.status(201).send(newTodo);
};
```

**Your answer here**:
1 - Belongs to the controller, this is reading directly from `req`. This is a HTTP concept and as a result, the model should not know anything about `req` or `res`.

2 - Belongs to the controller, this is validating the incoming request and sending a response, which is the controllers job. Model handles data.

3 - Belongs to the model, this function creates a new todo and assigns it an ID. This is data logic and as a result, is the job of the model.

4 - Belongs to the model, this line of code mutates the data of the array, which is data handling, so the job of the model.

5 - Belongs to the controller, this line is sending the HTTP response with a status code. This is request and response logic, and model doesn't handle this.
