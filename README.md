# Project "shell" in which to create/execute/test typescript problems

## NOTE: The empty project shell, with jest test capability, was created, for expediency, using Github Copilot. 
## NOTE: Any actual solutions created in here were not created using Github Copilot; only package/tsconfig/jestconfig and folder structure were created by Copilot.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Run tests:
   ```bash
   npm test
   ```

## Project Structure

- `src/problems/`: Place your code problems here. Each problem should have a `.ts` file with the implementation and a `.test.ts` file with tests.
- `dist/`: Compiled JavaScript files.

## Adding a New Problem

1. Create a new file in `src/problems/` for your problem, e.g., `solution-one.ts`.
2. Implement your function or class.
3. Create a corresponding test file `solution-one.test.ts` with Jest tests.
4. Run `npm test` to verify.

## Running

To run the compiled code:
```bash
npm start
```