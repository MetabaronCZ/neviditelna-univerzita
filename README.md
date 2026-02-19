# Domain detail page frontend app in Vue

Used libraries:

- **Vue** as UI library
- **vue-router** for routing
- **Typescript** as main language
- **axios** + **@tanstack/vue-query** for API calls
- **zod** for JSON data validations
- **Sass** for styling
- **Vitest** / **@vue/test-utils** / **axios-mock-adapter** for unit and component tests
- **i18next-vue** for text translation
- **date-fns** for time manipulation / formatting
- **FontAwesome** icons

Projects consists of 3 modules:

- **/api-types** - shared data / types for frontend and mocked backend
- **/api-mock** - mocked app backend
- **/frontend** - app frontend

## How to run

1. Install + build shared data / types

```
cd api-types
npm i
```

2. Install + run mocked backend (running on http://localhost:3001)

```
cd api-mock
npm i
npm start
```

3. Install + run app frontend (running on http://localhost:3000)

```
cd frontend
npm i
npm start
```

4. (Optional) Run tests

```
cd frontend
npm test
```
