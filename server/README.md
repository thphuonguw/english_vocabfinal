# English Vocabulary API Server

A comprehensive REST API server for an English vocabulary learning application built with Node.js, Express, TypeScript, and MongoDB.

## Features

- **User Authentication**: Register, login, and profile management with JWT tokens
- **Vocabulary Management**: CRUD operations for vocabulary words with CEFR levels
- **Flashcard System**: Create and manage flashcards for learning
- **Pronunciation Tracking**: Record and evaluate pronunciation scores
- **Quiz System**: Track quiz results and progress
- **Article Management**: Store and retrieve learning articles
- **Progress Tracking**: Monitor user vocabulary learning progress
- **Spaced Repetition**: Intelligent review scheduling algorithm

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Documentation**: Swagger/OpenAPI
- **Security**: Helmet, CORS, bcrypt

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── database.ts      # MongoDB connection
│   │   ├── firebase.ts      # Firebase configuration
│   │   └── swagger.ts       # API documentation setup
│   ├── controller/
│   │   ├── authController.ts        # Authentication logic
│   │   └── vocabularyController.ts  # Vocabulary CRUD operations
│   ├── middleware/
│   │   ├── auth.ts          # JWT authentication middleware
│   │   └── errorHandler.ts  # Global error handling
│   ├── models/
│   │   ├── User.ts          # User model
│   │   ├── Vocabulary.ts    # Vocabulary model
│   │   ├── Flashcard.ts     # Flashcard model
│   │   ├── Pronunciation.ts # Pronunciation tracking
│   │   ├── Quiz.ts          # Quiz results
│   │   ├── Article.ts       # Article model
│   │   └── UserVocabProgress.ts # Learning progress
│   ├── routes/
│   │   ├── auth.ts          # Authentication routes
│   │   └── vocabulary.ts    # Vocabulary routes
│   ├── utils/
│   │   └── jwt.ts           # JWT utilities
│   ├── app.ts               # Express app configuration
│   └── server.ts            # Server entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   Edit `.env` file with your configuration values.

4. **Set up MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in your `.env` file

5. **Run the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm run build
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `POST /api/auth/refresh` - Refresh access token

### Vocabulary
- `GET /api/vocabulary` - Get all vocabulary words (with pagination)
- `GET /api/vocabulary/:id` - Get vocabulary word by ID
- `POST /api/vocabulary` - Create new vocabulary word (protected)
- `PUT /api/vocabulary/:id` - Update vocabulary word (protected)
- `DELETE /api/vocabulary/:id` - Delete vocabulary word (protected)
- `GET /api/vocabulary/categories` - Get all CEFR levels
- `GET /api/vocabulary/random` - Get random vocabulary words

## Database Models

### User
- `id_user`: Unique user identifier
- `userName`: Username
- `email`: Email address
- `password`: Hashed password
- `phone`: Phone number
- `address`: User address
- `avatar`: Profile picture URL
- `role`: User role (guest/learner/admin)
- `isVerified`: Email verification status
- `isAdmin`: Admin privileges
- `createdAt`: Account creation date
- `description`: User description
- `isDeleted`: Soft delete flag
- `vocabProcess`: Vocabulary learning progress

### Vocabulary
- `id_word`: Unique word identifier
- `word`: The vocabulary word
- `meaning`: Word definition
- `example`: Usage example
- `CEFR_level`: CEFR proficiency level (A1-C2)
- `pronunciation`: Phonetic pronunciation
- `related_words`: Related vocabulary
- `audio_url`: Audio pronunciation URL
- `created_at`: Word creation date

### Flashcard
- `id_flashcard`: Unique flashcard identifier
- `id_word`: Reference to vocabulary word

### Pronunciation
- `id`: Unique pronunciation record identifier
- `user_id`: Reference to user
- `word_id`: Reference to vocabulary word
- `score`: Pronunciation score (0-100)
- `evaluated_at`: Evaluation timestamp

### Quiz
- `id_quizz`: Unique quiz record identifier
- `id_user`: Reference to user
- `id_vocab`: Reference to vocabulary word
- `score`: Quiz score (0-100)
- `taken_at`: Quiz completion timestamp

### Article
- `id_article`: Unique article identifier
- `title`: Article title
- `content`: Article content
- `country`: Country of origin
- `published_at`: Publication date

### UserVocabProgress
- `id`: Unique progress record identifier
- `id_user`: Reference to user
- `id_word`: Reference to vocabulary word
- `is_learned`: Learning completion status
- `progress`: Learning progress (0-100)
- `last_review`: Last review timestamp

## Environment Variables

Required environment variables in `.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/english_vocab_db
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your_refresh_token_secret_here
JWT_REFRESH_EXPIRES_IN=30d
API_URL=http://localhost:5000
```

## API Documentation

Once the server is running, you can access the Swagger API documentation at:
```
http://localhost:5000/api-docs
```

## Development

### Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests (to be implemented)

### Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use async/await for database operations
- Implement proper error handling
- Add JSDoc comments for API documentation

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Helmet security headers
- Input validation
- Rate limiting (to be implemented)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License. 