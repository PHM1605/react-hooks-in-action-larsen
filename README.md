## Initialization
```sh
npx create-react-app .
npm i history react-router-dom@latest react-icons

```
Notice the folder structure, that's the template for organizing React states & reducers.

## Setup mockup test server
```sh
npm i -g json-server
npm i @tanstack/react-query
json-server --watch db.json --port 3001
npx json-server@0.17.4 --watch db.json --port 3001 --delay 3000
npm start
```