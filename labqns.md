
# CNAD Theory Questions & Answers

# LAB 1 – Microservices Basics

### Q1. Why create separate project folders/repositories for User Service and Order Service?
**Answer:**
- Each microservice works independently.
- Easier to develop, test and deploy separately.
- Changes in one service won't directly affect another.
- Different teams can work on different services.

### Q2. How can you change the port in AWS without changing the code?
**Answer:**
- Use Environment Variables.
- Store the port number in an environment variable.
- Use `process.env.PORT` in the code.
- Change the environment variable in AWS instead of editing the code.

### Q3. Why use `res.status(201)` instead of `res.status(200)` for POST?
**Answer:**
- HTTP 201 means Created.
- It tells the client that a new resource was successfully created.
- HTTP 200 means the request was successful but doesn't specifically indicate creation.

### Q4. Where should logs go in a production system with many microservices?
**Answer:**
- Send logs to a centralised logging system.
- Examples: AWS CloudWatch or ELK Stack.
- Allows developers to monitor, search and troubleshoot logs from different services in one place.

---

# LAB 2 – Microservices & HTTP

### Q1. Why use different ports for different services locally, but less critically in Kubernetes?
**Answer:**
- Locally, multiple services running on the same machine need different ports to avoid conflicts.
- In Kubernetes, each container has its own network environment.
- Services can communicate using Kubernetes Service names and internal networking.
- Therefore, different services can use the same container port.

### Q2. Why return HTTP 400 instead of HTTP 500 for validation errors?
**Answer:**
- HTTP 400 = Bad Request (client sent invalid data).
- HTTP 500 = Internal Server Error (problem with the server).
- Validation errors are caused by incorrect user input, not a server failure.

---

# LAB 3 – Routes, CRUD, Logging & Git

### Q1. How does `express.Router()` help when working in a team?
**Answer:**
- Separates routes into different files.
- One developer can work on Products while another works on Reviews.
- Reduces conflicts when multiple developers work on the same project.
- Makes code easier to maintain and organise.

### Q2. What is the difference between PUT and POST?
**Answer:**
- POST = Create a new resource.
- PUT = Update or replace an existing resource.
- Example: POST creates a product; PUT updates an existing product.

### Q3. Why validate inputs again in the PUT method?
**Answer:**
- Users may submit invalid data when updating.
- Ensures required fields and correct data types are provided.
- Prevents incorrect or incomplete data from being saved.
- Protects data integrity.

### Q4. How does `requestId` help when searching logs in AWS CloudWatch?
**Answer:**
- Every request gets a unique ID.
- Search CloudWatch using that requestId.
- Find all logs related to that specific request.
- Makes troubleshooting and tracking user actions easier.

### Q5. What are the benefits of Pull Requests (PRs) compared to direct command-line merging?
**Answer:**
- Allows teammates to review code before merging.
- Finds bugs and security issues early.
- Allows discussion and feedback.
- Ensures code quality and follows team standards.
- Adds a human review process before changes enter the main branch.

### Q6. How can Postman automatically pass the Login ID to the Create Order request?
**Answer:**
- Use Postman Environment Variables and Tests/Post-response scripts.
- After Login, extract the ID from the response.
- Save it into an environment variable.
- Use `{{variableName}}` in the Create Order request.
- This avoids manually copying and pasting IDs.

Example:

**Login request – Post-response script:**
```javascript
const response = pm.response.json();
pm.environment.set("userId", response.id);
```

**Create Order request – Body:**
```json
{
    "userId": "{{userId}}"
}
```

---

# QUICK REVISION – IMPORTANT STATUS CODES

| Status Code | Meaning |
|---|---|
| 200 | OK – Request successful |
| 201 | Created – New resource created |
| 204 | No Content – Successful, no response body |
| 400 | Bad Request – Invalid client input |
| 401 | Unauthorized – Authentication required or invalid |
| 403 | Forbidden – Access not allowed |
| 404 | Not Found – Resource does not exist |
| 500 | Internal Server Error – Server-side problem |

# QUICK REVISION – IMPORTANT CONCEPTS

| Concept | Remember |
|---|---|
| Microservices | Separate, independently deployable services |
| Express Router | Organises routes into separate files |
| POST | Create |
| GET | Read |
| PUT | Update/replace |
| DELETE | Delete |
| Middleware | Code that runs between request and response |
| Request ID | Unique ID used to track a request |
| Environment Variables | Store configuration outside the code |
| CloudWatch | Centralised AWS logging and monitoring |
| Pull Request | Code review before merging |
| Postman Variables | Store and reuse data between requests |
