# CareerPath AI API

Protected endpoints require `Authorization: Bearer <token>`.

## Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

## Profile and dashboard

- `GET /api/users/profile`
- `PUT /api/users/profile`
- `GET /api/dashboard`

## Assessments

- `GET /api/assessments/questions?category=Technical%20Skills`
- `POST /api/assessments/submit`
- `GET /api/assessments/history`
- `GET /api/assessments/:id`

## Careers and recommendations

- `GET /api/careers`
- `GET /api/careers/:id`
- `POST /api/careers/recommendations`

## Skills

- `GET /api/skills`
- `POST /api/skills`
- `PUT /api/skills/:id`

## Roadmaps

- `GET /api/roadmaps`
- `POST /api/roadmaps`
- `PUT /api/roadmaps/:id/tasks/:taskId`

## Administrator

- `GET /api/admin/users`
- `GET /api/admin/questions`
- `POST /api/admin/questions`
- `PUT /api/admin/questions/:id`
- `DELETE /api/admin/questions/:id`
- `GET /api/admin/statistics`
- `POST /api/admin/careers`
- `PUT /api/admin/careers/:id`
- `DELETE /api/admin/careers/:id`
