# Week 5 Lab – Reflective Questions

## Exercise 9

**Q1. How did `useEffect()` and axios help separate logic from UI?**

`useEffect()` keeps fetch logic out of the JSX. The component renders what it has, and the effect runs after — updating state when data arrives. Result: JSX stays clean, data logic stays isolated, and each is easy to debug independently.

---

**Q2. What state challenges did you face with forms and API responses?**

- Data arrives async, so the form briefly shows empty fields → solved with a `loading` state
- After a PUT, you have to decide: re-fetch from API or trust local state?
- Many `useState` calls per field gets messy → cleaner to use one `formData` object with a shared `handleChange`

---

**Q3. How does REST structure help write cleaner React code?**

REST URLs map almost 1-to-1 with React routes:

| REST endpoint | React route |
|---|---|
| `GET /articles` | `/articles` |
| `GET /articles/:id` | `/articles/:id` |
| `PUT /articles/:id` | `/articles/:id/edit` |

Predictable conventions mean less guesswork and easier onboarding for new developers.

---

## Exercise 10

**Q1. How do sub-resource routes like `/journalists/:id/articles` help?**

The relationship is baked into the URL — no need to read filtering logic to understand what data comes back. The backend controls what's returned, and authorization rules (e.g. only show published articles) stay server-side.

---

**Q2. Benefits of nested routes for resource relationships?**

- Enforce ownership — `/journalists/:id/articles` can *only* return that journalist's articles
- Backend handles access rules, frontend doesn't need to know them
- URL = query, no manual filter params needed

---

**Q3. Challenges managing multiple filter states?**

- Allowing both filters at once raises a question: fetch on every change, or wait for an "Apply" button?
- Resetting one filter when the other changes keeps logic simple but limits combined use
- Need to distinguish "nothing selected yet" vs "filter returned no results" for good UX

---

**Q4. How did you handle state updates with multiple inputs affecting one output?**

Each dropdown's `onChange` resets the other filter, then fires its own API call. Both write to the same `articles` state, so the list re-renders automatically. A `loading` flag prevents showing stale results mid-fetch.

---

**Q5. Frontend filtering vs. API-based filtering?**

| | Client-side | Server-side |
|---|---|---|
| Speed | Fast (no network trip) | Adds latency |
| Scale | Poor — loads all data | Great — only fetches what's needed |
| Security | Exposes all data to client | Data stays server-side |
| Complexity | Simple | Requires backend logic |

**Verdict:** For a news app with many articles, server-side filtering wins.

---

**Q6. How would you support filtering by both journalist AND category?**

Add query params to the existing endpoint:

```
GET /articles?journalistId=1&categoryId=2
```

Backend checks which params exist and builds the query dynamically. Already implemented in Q4 bonus using axios `params`. For more complex needs (search, date range, pagination), a dedicated `/articles/search` endpoint makes more sense.

---

**Q7. What did this exercise teach about React state, forms, and REST APIs?**

The data flow became concrete:

> user selects → state updates → axios fires → response updates state → React re-renders

State isn't just for UI — it's the bridge between user input and API data. Managing that bridge well (reset filters, show loading, handle errors) is what makes a component actually usable.