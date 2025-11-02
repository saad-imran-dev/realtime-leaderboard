# 🏆 Real-Time Leaderboard

A real-time leaderboard system for ranking and scoring players across games or activities — featuring user authentication, score submission, and live leaderboard updates using **Redis Sorted Sets**.

---

## 🚀 Overview

This project involves building a **backend system** for a real-time leaderboard service.  
Users can register, log in, submit scores, and see their live rankings among other players.  
The leaderboard updates instantly when new scores are added.

This project was created and submitted to [roadmap.sh](https://roadmap.sh/projects/realtime-leaderboard-system)

---

## 🧩 Features

- **User Authentication** – Secure registration and login for users.
- **Score Submission** – Submit scores for various games or activities.
- **Real-Time Leaderboard** – View live updates as players improve their scores.
- **User Rankings** – Query and display user ranks efficiently.
- **Top Players Report** – Generate reports of top performers over specific time frames.
- **Redis Integration** – Leverage Redis Sorted Sets for fast ranking and score operations.

---

## 🏗️ Tech Stack

- **Backend Framework:** NestJS
- **Database:** PostgreSQL
- **Cache & Ranking Engine:** Redis (using Sorted Sets)
- **Authentication:** JWT / Passport
- **API Format:** REST

---

## 🧠 Key Concepts

### ⚙️ Redis Sorted Sets

- **Storage:** Store leaderboard data with user IDs as members and scores as sorted values.
- **Real-Time Updates:** Automatically update user ranks when scores change.
- **Rank Queries:** Use Redis commands like:
  - `ZADD` – Add or update user scores
  - `ZRANGE` / `ZREVRANGE` – Get top-ranked users
  - `ZRANK` / `ZREVRANK` – Get a user’s current rank

---

## 🧾 Example API Endpoints

| Endpoint                            | Method | Description                      |
| ----------------------------------- | ------ | -------------------------------- |
| `/auth/signup`                      | `POST` | Register a new user              |
| `/auth/login`                       | `POST` | Log in and get a JWT token       |
| `/auth/profile`                     | `GET`  | Get user profile                 |
| `/leaderboard/score`                | `POST` | Submit a user’s score            |
| `/leaderboard/:game/top-ranked`     | `GET`  | Get top users on the leaderboard |
| `/leaderboard/:game/rank?username=` | `GET`  | Get a user’s rank and score      |

---

## 🧪 Running the Project

### 1. Clone the Repository

```bash
https://github.com/saad-imran-dev/realtime-leaderboard.git
cd realtime-leaderboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a .env file:

```bash
REDIS_HOST=''
REDIS_PORT=0000

DATABASE_HOST=''
DATABASE_DB=''
DATABASE_USER=''
DATABASE_PASSWORD=''
DATABASE_PORT=0000

JWT_SECRET=''
```

### 4. Run the Server

```bash
npm run start:dev
```

### 5. Test the API

Use Postman, Insomnia, or curl to test endpoints.
