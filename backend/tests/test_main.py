import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from main import app, get_current_user
from database import Base, get_db
import models

# Use in-memory SQLite for tests
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

def test_create_user():
    response = client.post(
        "/signup",
        json={"username": "testuser", "email": "test@example.com", "password": "testpassword"},
    )
    assert response.status_code == 200
    assert response.json()["username"] == "testuser"

def test_login_for_access_token():
    # First create a user
    client.post(
        "/signup",
        json={"username": "testuser", "email": "test@example.com", "password": "testpassword"},
    )
    
    # Try to login
    response = client.post(
        "/token",
        data={"username": "testuser", "password": "testpassword"},
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"

def test_create_event():
    # Create user and login
    client.post(
        "/signup",
        json={"username": "testuser", "email": "test@example.com", "password": "testpassword"},
    )
    login_resp = client.post(
        "/token",
        data={"username": "testuser", "password": "testpassword"},
    )
    token = login_resp.json()["access_token"]
    
    # Create event
    response = client.post(
        "/events/",
        json={
            "title": "Test Event",
            "description": "Test Description",
            "date": "2026-05-01T10:00:00",
            "location": "Test Location",
            "status": "Upcoming"
        },
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    assert response.json()["title"] == "Test Event"
    assert response.json()["owner_id"] is not None

def test_get_events_scoping():
    # User 1
    client.post(
        "/signup",
        json={"username": "user1", "email": "user1@example.com", "password": "password"},
    )
    user1_token = client.post(
        "/token", data={"username": "user1", "password": "password"}
    ).json()["access_token"]
    
    # User 2
    client.post(
        "/signup",
        json={"username": "user2", "email": "user2@example.com", "password": "password"},
    )
    user2_token = client.post(
        "/token", data={"username": "user2", "password": "password"}
    ).json()["access_token"]
    
    # User 1 creates an event
    client.post(
        "/events/",
        json={"title": "User1 Event", "description": "", "date": "2026-05-01T10:00:00", "location": "", "status": "Upcoming"},
        headers={"Authorization": f"Bearer {user1_token}"}
    )
    
    # User 2 should not see User 1's event
    response = client.get(
        "/events/",
        headers={"Authorization": f"Bearer {user2_token}"}
    )
    assert response.status_code == 200
    assert len(response.json()) == 0
    
    # User 1 should see their event
    response = client.get(
        "/events/",
        headers={"Authorization": f"Bearer {user1_token}"}
    )
    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["title"] == "User1 Event"
