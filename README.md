# E-Commerce Product Management System

A full-stack application for managing e-commerce products, built with FastAPI (backend) and React + TypeScript (frontend).

## Features

- **Product Catalog**: View all products with pagination
- **Product Details**: View detailed information including dimensions and average ratings
- **Search**: Search products by name
- **CRUD Operations**: Create, read, update, and delete products
- **Average Ratings**: Calculate and display average product ratings from reviews

## Tech Stack

- **Backend**: FastAPI, SQLAlchemy, SQLite, Alembic
- **Frontend**: Vite, React, TypeScript, Axios

## Setup

### Backend

1. Navigate to `backend/` directory
2. Install dependencies: `pip install -r requirements.txt`
3. Run migrations: `python -m alembic upgrade head`
4. Populate sample data: `python populate.py`
5. Start server: `python run.py`

API available at: http://localhost:8000

### Frontend

1. Navigate to `frontend/` directory
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

App available at: http://localhost:5174

## API Endpoints

- `GET /produtos/` - List products (with pagination)
- `GET /produtos/{id}` - Get product details
- `POST /produtos/` - Create product
- `PUT /produtos/{id}` - Update product
- `DELETE /produtos/{id}` - Delete product
- `GET /produtos/busca/?q={query}` - Search products
- `GET /produtos/{id}/avaliacao-media` - Get average rating

## Database Schema

- Products with dimensions and categories
- Orders and order items
- Reviews with ratings and comments
- Consumers and sellers

## Future Enhancements

- User authentication
- Order management
- Review management
- Responsive design improvements
- Caching for performance
