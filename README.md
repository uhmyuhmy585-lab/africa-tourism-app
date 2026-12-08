# africa-tourism-app
Mobile app for exploring tourism across African countries













### Run the API and database with Docker

Install and start Docker Desktop first. From the repository root, create a local environment file and set a password for PostgreSQL:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and replace `POSTGRES_PASSWORD` with a local password, then build and start both services:

```powershell
docker compose up --build
```

The API is available at `http://localhost:3000/api/v1/health` and Swagger docs at `http://localhost:3000/api/docs`. Stop the services with `Ctrl+C`, or run `docker compose down`.

###  run the NestJS
npm run api

### Run the mobile app

The mobile app uses Expo SDK 58. Start Metro from the repository root with:

```powershell
npm run mobile
```

Open the project with Expo Go SDK 58. To clear Metro's cache, run `npx expo start --clear` from `apps\mobile`.
You can also run `npx expo start --clear` directly from the repository root.

Screens use Expo Router file-based routes in `apps\mobile\app`: auth screens are in `(auth)`, main tabs in `(tabs)`, and detail routes in `country/[id]` and `attraction/[id]`.

#### MOBILE APP FRAMEWORK
             ANDROID APP
                  |
             iOS APP
                  |
                  v
          React Native Mobile
                  |
             HTTPS / REST
                  |
                  v
          NestJS API Gateway
                  |
      +-----------+------------+
      |           |            |
    Auth       Tourism       Booking
    Module     Modules       Modules
      |           |            |
      +-----------+------------+
                  |
                  v
           Prisma ORM
                  |
                  v
          PostgreSQL + PostGIS
                  |
       +----------+-----------+
       |          |           |
    Geography  Content    Bookings