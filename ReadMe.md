# africa-tourism-app
Mobile app for exploring tourism across African countries

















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