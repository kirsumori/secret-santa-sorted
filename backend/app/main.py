
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import Base, engine
from app.routes import groups, assignments, wishlists

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Secret Santa, Sorted API",
    description="Backend API for Secret Santa gift exchange",
    version="1.0.0"
)

# Allow the React frontend to communicate with this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Register API routes
app.include_router(groups.router)
app.include_router(assignments.router)
app.include_router(wishlists.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to Secret Santa, Sorted API!",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
