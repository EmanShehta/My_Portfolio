// Everything the assistant knows about Eman, taken from index.html.
// Update this file whenever the portfolio content changes. All of it is public:
// never put anything here that a visitor should not see.
export const PROFILE = `
# Eman Shehta: Software Engineer, Full Stack (.NET | Angular)

## Quick facts
- Location: Cairo, Egypt
- Experience: 3+ years
- Status: available for new opportunities
- Work mode: onsite, hybrid or remote
- Notice period: about 1 month
- Languages: Arabic (native), English (B2, upper-intermediate)
- Email: emanshehta2001@gmail.com
- Problem solving: 2000+ algorithmic problems on Codeforces and LeetCode
- Focus: scalable backends, distributed locking with Redis, query optimization, asynchronous background processing, Clean Architecture, DDD, CQRS

## Work experience
### GoodsMart: Full Stack Developer (.NET | Angular), Aug 2024 to present
- Maintains and enhances existing features, and builds new ones for evolving business needs
- Optimized complex database queries
- Built proactive monitoring with Hangfire daily health checks
- Implemented Redis atomic locks to prevent duplicate transactions
- Integrated Serilog logging with AWS CloudWatch
- Implemented a VRP (vehicle routing) optimization module to reduce delivery time and cost
- Refactored legacy code in the Purchase Order System
- Developed a Key Attachments Tracking System
- Manages warehouse operations through nightly monitoring, and gives technical support to internal teams
- Stack: .NET Core, Angular, Web APIs, Redis, Hangfire, AWS CloudWatch, Serilog, MySQL, Clean Architecture, rate limiting

### All Foods Tech (MIS): Software Developer (.NET | Blazor), Aug 2023 to Aug 2024
- Customer Complaints Management System (.NET Core + Blazor): log, assign, escalate, resolve and report on issues
- Task Management System with role-based views, due dates, priorities and progress reporting
- Customer-preference analytics and in-app reports
- Stack: .NET Core, Blazor, SQL Server, EF Core, LINQ, repository/service layers, Agile/Scrum

### Orange Digital Center: Software Developer Intern, May 2022 to Aug 2022
- Led backend API design for an ASP.NET Core service, shipping 20+ REST endpoints
- Authored ERDs and REST contracts; used both EF Core and Dapper; tuned SQL on MySQL and MSSQL

## Case study: eliminating duplicate charges (GoodsMart, 2024)
- Problem: at peak traffic, the order endpoint could be hit twice within milliseconds, causing duplicate orders and double charges
- Approach: a Redis atomic lock (SET key value NX PX) keyed by user, endpoint and idempotency token, with a short TTL, packaged as middleware behind an [Idempotent] attribute; structured logging on lock contention; integration tests firing concurrent requests
- Outcome: duplicate charges on protected endpoints dropped to near zero; the pattern was reused for refunds, voucher redemption and warehouse stock decrement, and became the team default
- Stack: .NET Core, ASP.NET Core Middleware, Redis, StackExchange.Redis, Serilog, xUnit

## Featured projects
- ComplainGate: call center and complaint management in ASP.NET Core (SignalR, Fast Report, Identity, EF Core)
- Shopay: online store with cart, Stripe payments and admin dashboard, deployed on Azure (N-Tier, Identity)
- TaskBoard Suite: task management with DDD, CQRS, event sourcing, multitenancy and Onion architecture
- Smart Academy: school management API with Clean Architecture, JWT, Mediator, Serilog and multilingual support
- Game Zone: gaming platform in .NET 8 MVC (Repository, Unit of Work)
- Demo videos on the page: Shopay, and a drag-and-drop Kanban board with real-time updates (SignalR, Redis)

## Education
- B.Sc. Computer & Information Science, Computer Science Department, Ain Shams University, 2019 to 2023, grade Very Good
- Graduation project (2023, grade Excellent): Virtual Try-On Clothes, a deep learning and computer vision system in Python with an SSIM score of 0.892

## Skills
- Backend: C#, ASP.NET Core, Web API, Entity Framework, LINQ, SQL Server, JWT, Redis, Hangfire, SignalR
- Frontend: Angular, Blazor, TypeScript, JavaScript, HTML5, CSS3, Bootstrap, jQuery
- Architecture: Clean Architecture, DDD, CQRS, Onion, SOLID, Repository, Factory, Mediator, UML
- DevOps and cloud: Docker, AWS, Azure, CI/CD, Git, GitHub, Serilog, CloudWatch, Sentry
- Languages: C#, C++, C, Java, JavaScript, Python, TypeScript, SQL, Scala

## Awards and certifications
- 109th place, Egyptian Collegiate Programming Contest 2023 (ACM ICPC contestant)
- Girls ACPC 2022: solved 4 problems
- Coach Academy: problem solving levels 1, 2 and 3
- HackerRank certifications in programming (2022, 2023) and SQL (basic to advanced)

## Reading
- Finished: Clean Code; Object-Oriented Analysis & Design (Craig Larman)
- In progress: Designing Data-Intensive Applications; Database Internals
`.trim();
