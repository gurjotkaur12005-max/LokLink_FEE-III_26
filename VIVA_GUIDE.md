# LokLink — quick viva guide

Use this as a study guide. Read the actual component and try changing a small part yourself so you can explain the code confidently.

## 1. What does the website do?

LokLink is a citizen-service website. A visitor can explore locality information, report a civic problem and receive a Tracking ID, check complaint progress, search government schemes, and create a personal LokLink ID. A signed-in user can also see their complaint list and account activity.

## 2. Why React and Vite?

- **React** builds the website using reusable UI components. Each page is a React function component that returns JSX.
- **Vite** runs the development server and creates the optimized production files.
- **React Router** changes pages without reloading the whole website.

## 3. How is the code organised?

- `pages/` contains the seven main page components.
- `components/` contains shared pieces such as the header, footer, icons, cards, loading placeholders and page headings.
- `context/` shares login information, saved schemes and notifications across pages.
- `hooks/` contains reusable logic for loading data, delaying search requests and validating forms.
- `services/` contains the API client and the browser demo data service.
- `data/` contains the sample locality, emergency-contact and scheme information.

## 4. React concepts used

- `useState` stores values that change, such as a search term, selected tab or open menu.
- `useEffect` runs side effects such as loading API data and listening for page scroll changes.
- `useContext` lets pages access the shared LokLink account state without passing it through every component.
- `useReducer` handles shared actions such as signing in, signing out and saving a scheme.
- `useMemo` avoids repeating a filter calculation when its inputs have not changed.
- `useCallback` keeps the retry and notification functions stable between renders.
- `React.lazy` loads a page component when the visitor opens that route, which supports code splitting.

## 5. How does complaint tracking work in the demo?

1. The report form checks required fields before submission.
2. The API service creates a unique ID in the form `LL-year-code` and stores the complaint.
3. The Track page requests the complaint using that ID.
4. The page displays the complaint details and a five-step progress indicator.

In demo mode, the progress stage is simulated from the complaint creation time. A real service should receive status updates from the responsible department through its backend.

## 6. How does login work in the demo?

Registration stores a demo account and creates a session. Login compares the entered password hash and creates a new session record. The Activity page reads those session records and shows the login time, logout time and duration.

The demo stores information in the browser's `localStorage`. This is useful for showing the front-end flow, but it is not secure production authentication. A real application must verify users on the server, hash passwords on the server and store information in a database.

## 7. What should be tested before showing the project?

- Search for Pune, Jaipur and a locality keyword in Explore.
- Submit a complaint with all required details and copy its Tracking ID.
- Open Track and enter that ID.
- Search a government scheme, open its details and save it.
- Register a new account, sign out and sign back in.
- Open Activity and check that the session records appear.
- Try an invalid email, short password, missing complaint category and invalid phone number to see the validation messages.
- Run `npm test` for the included API service tests and `npm run build` before deployment.

## 8. Important distinction

The supplied project ZIP did not contain a running SQL backend. Therefore this React/Vite version uses the same browser-based demo data flow by default. The service can call a REST backend when `VITE_API_URL` is configured. Do not describe localStorage as MySQL or as a live government database.
