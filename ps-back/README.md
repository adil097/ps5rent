# PS Rental (Django + DRF)

Minimal rental API with Django REST Framework.

## Quick Start with Docker (Recommended)

1. **Create `.env` file** (optional, defaults are set in docker-compose.yml):
   ```bash
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   ALLOWED_HOSTS=localhost,127.0.0.1,0.0.0.0
   ```

2. **Build and run with Docker Compose**:
   ```bash
   docker-compose up --build
   ```

3. **Create superuser** (in another terminal):
   ```bash
   docker-compose exec web python manage.py createsuperuser
   ```

4. **Access the API**:
   - API: http://localhost:8000
   - Admin: http://localhost:8000/admin

## Local Development (without Docker)

1. Create a virtualenv and activate it
2. `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and adjust settings
4. Set up PostgreSQL and configure `DATABASE_URL` in `.env`
5. `python manage.py migrate`
6. `python manage.py createsuperuser`
7. `python manage.py runserver`

## Docker Commands

- **Start services**: `docker-compose up`
- **Start in background**: `docker-compose up -d`
- **Stop services**: `docker-compose down`
- **View logs**: `docker-compose logs -f`
- **Run migrations**: `docker-compose exec web python manage.py migrate`
- **Create superuser**: `docker-compose exec web python manage.py createsuperuser`
- **Access Django shell**: `docker-compose exec web python manage.py shell`
- **Rebuild after changes**: `docker-compose up --build`

## API Endpoints

- `GET /api/all/` — list items available for rent (public, paginated with `?page=2`)
- `POST /api/auth/signup/` — signup with `{phone, password}`
- `POST /api/auth/login/` — login with `{phone, password}` (returns JWT)
- `GET /api/auth/me/` — get current user (requires JWT authentication)

## Notes

- **Docker**: Uses PostgreSQL automatically via docker-compose
- **Local**: Uses SQLite by default; set `DATABASE_URL` to use Postgres
- **Redis**: Configured via `REDIS_URL` for caching (optional)
- **CORS**: Configured for development (allows all origins when DEBUG=True)
