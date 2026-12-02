# Assignment 2

## Part 1 – Node.js Core Modules
`npm run part1` runs all 20 functions (in `part1/index.js`) with the example inputs.
Sample files: `notes.txt`, `big.txt`, `source.txt`, `data.txt`.

## Part 2 – CRUD with the http module
`npm start` starts the server on http://localhost:3000. Data lives in `part2/users.json` (read/written with `fs` on every request).

| Name | Method | URL |
|---|---|---|
| Add User | POST | /user |
| Update User | PATCH | /user/:id |
| Delete User | DELETE | /user/:id |
| Get All Users | GET | /user |
| Get User By ID | GET | /user/:id |

Import `Assignment2.postman_collection.json` into Postman to test.

## Bonus
`bonus.js` – LeetCode 1539, Kth Missing Positive Number.
