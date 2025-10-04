# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MERN stack application (MongoDB, Express, React, Node.js) for managing products. Currently in early development stage with basic Express server and MongoDB configuration.

## Architecture

### Backend Structure
- **Entry point**: `backend/server.js` - Express server running on port 5000
- **Database config**: `backend/config/db.js` - MongoDB connection using Mongoose
- **Module system**: CommonJS (specified in package.json)
- **Environment**: Uses dotenv for environment variables

### Database
- MongoDB Atlas connection configured via `MONGO_URI` environment variable
- Database name: `products`
- Connection happens when server starts (line 14 in server.js)

### Current State
- Minimal Express app with single placeholder route: `GET /products`
- No models, routes, or controllers directories exist yet
- Server and database configuration are the only implemented components

## Development Commands

**Start development server** (with auto-reload):
```bash
npm run dev
```
Uses nodemon to watch `backend/server.js`

**Run tests**:
```bash
npm test
```
Note: Tests not yet configured

## Environment Variables

Required in `.env` file:
- `MONGO_URI` - MongoDB connection string (Atlas or local)

## Key Implementation Notes

- Package.json type is set to "commonjs" but backend code uses ES6 imports - ensure package.json is updated to `"type": "module"` or convert imports to require()
- Database connection error handling exits process with code 1 on failure
- MongoDB connection logs connection host on success
