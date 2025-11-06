# TypeScript Express Backend Template

A modern, TypeScript-based Express.js backend template with essential setup and best practices.

## Features

- TypeScript support
- Express.js framework
- CORS enabled
- Security with Helmet
- Request logging with Morgan
- Environment variables with dotenv
- Error handling middleware
- Hot reloading in development
- Production-ready configuration

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Production Build

Build the project:
```bash
npm run build
```

Run in production:
```bash
npm start
```

## Project Structure

```
src/
├── config/        # Configuration files
├── controllers/   # Route controllers
├── middleware/    # Custom middleware
├── routes/        # API routes
├── app.ts         # Express app setup
└── server.ts      # Server entry point
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

## License

ISC