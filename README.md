# Support Ticket System

A full-stack support ticket system with LLM-powered auto-categorization built with Django, React, and PostgreSQL.

## Features

- Submit support tickets with automatic category and priority suggestions via LLM
- Browse and filter tickets by category, priority, and status
- Search tickets by title and description
- Real-time statistics dashboard with database-level aggregation
- Fully containerized with Docker

## Tech Stack

- **Backend**: Django 4.2 + Django REST Framework + PostgreSQL
- **Frontend**: React 18
- **LLM Integration**: OpenAI GPT-3.5-turbo
- **Infrastructure**: Docker + Docker Compose

## Setup Instructions

1. **Clone the repository** (or extract the zip file)

2. **Set your LLM API key** (optional but recommended):
   ```bash
   export LLM_API_KEY=your_openai_api_key_here
   ```
   
   If you don't provide an API key, the system will still work but won't provide LLM-based suggestions (will default to "general" category and "medium" priority).

3. **Run the application**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api
   - Django Admin: http://localhost:8000/admin

The application will automatically:
- Create the PostgreSQL database
- Run Django migrations
- Start all services

## LLM Integration Design

### Why OpenAI GPT-3.5-turbo?

I chose OpenAI's GPT-3.5-turbo for several reasons:

1. **Reliability**: Well-established API with consistent response format
2. **Cost-effective**: Cheaper than GPT-4 while maintaining good accuracy for classification tasks
3. **Speed**: Fast response times suitable for real-time user interactions
4. **JSON mode**: Reliable structured output for category/priority extraction

### Prompt Design

The classification prompt is designed to:
- Provide clear category definitions (billing, technical, account, general)
- Define priority levels with specific criteria (critical, high, medium, low)
- Request structured JSON output for easy parsing
- Use low temperature (0.3) for consistent, deterministic results

### Error Handling

The system gracefully handles LLM failures:
- Missing API key → defaults to "general" category and "medium" priority
- API timeout/error → same fallback behavior
- Invalid response → validates and sanitizes output
- Ticket submission always succeeds regardless of LLM status

## API Endpoints

- `POST /api/tickets/` - Create a ticket (returns 201)
- `GET /api/tickets/` - List tickets with filters (?category=, ?priority=, ?status=, ?search=)
- `PATCH /api/tickets/<id>/` - Update a ticket
- `POST /api/tickets/classify/` - Get LLM suggestions for a description
- `GET /api/tickets/stats/` - Get aggregated statistics

## Database Design

The Ticket model enforces all constraints at the database level:
- `title`: CharField with max_length=200, required
- `description`: TextField, required
- `category`: CharField with choices (billing, technical, account, general)
- `priority`: CharField with choices (low, medium, high, critical)
- `status`: CharField with choices (open, in_progress, resolved, closed), defaults to "open"
- `created_at`: DateTimeField with auto_now_add=True

## Key Implementation Details

### Stats Endpoint Optimization

The `/api/tickets/stats/` endpoint uses Django ORM's database-level aggregation:
- `Count()` for ticket counts
- `Avg()` for average tickets per day
- `TruncDate()` for date grouping
- No Python-level loops for aggregation

### Frontend UX

- LLM classification triggers on description blur (after user finishes typing)
- Loading states during LLM calls
- Form clears without page reload after submission
- Stats auto-refresh when new tickets are created
- Editable category/priority dropdowns (user can override suggestions)

### Docker Configuration

- PostgreSQL service with persistent volume
- Backend service with automatic migrations on startup
- Frontend service with hot-reload for development
- Proper service dependencies (db → backend → frontend)
- Environment variable for LLM API key (not hardcoded)

## Design Decisions

1. **Single-page application**: Better UX with no page reloads
2. **Blur-triggered classification**: Balances UX (not too aggressive) with functionality
3. **Graceful degradation**: System works without LLM API key
4. **Database-level aggregation**: Ensures scalability for large datasets
5. **Minimal styling**: Focus on functionality over aesthetics (as specified)
6. **RESTful API design**: Standard HTTP methods and status codes

## Development Notes

- The system uses Django's built-in ORM for all database operations
- CORS is enabled for local development
- All API responses are JSON
- Frontend uses functional React components with hooks
- No authentication implemented (out of scope for this assessment)