# CloudDesk Workload

A deliberately small, prebuilt Node.js + PostgreSQL application workload for AWS deployment training.

## Purpose

This repository is the application handoff from a fictional development team. The cloud engineer's task is to assess, deploy, secure, validate, document, and operate it. Application feature development is out of scope.

## Components

- `backend/`: Express API
- `frontend/`: Static HTML/CSS/JavaScript interface
- `database/`: PostgreSQL schema and seed data
- `.env.example`: Required backend configuration variables

## Runtime requirements

- Node.js 20 or later
- PostgreSQL 15 or later
- Backend listens on port 3000 by default
- Frontend is static content and can be served by Nginx

## Local setup

1. Create a PostgreSQL database and apply `database/init.sql`.
2. Copy `backend/.env.example` to `backend/.env` and set the database connection details.
3. From `backend/`, run `npm install`.
4. Run `npm start`.
5. Serve `frontend/` with a static web server and configure `/api/` to reach the backend.

See `docs/` in your infrastructure portfolio repository for the deployment and operational documentation you will create during the exercise.

## Important

This is a training workload, not a production-ready application. It intentionally keeps application logic small so the exercise can focus on AWS architecture, Linux administration, deployment, security, Git, and engineering documentation. Do not commit real credentials or `.env` files.
