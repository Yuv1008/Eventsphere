# Yuvraj Singh Goraya #300206199
from pydantic import BaseModel, EmailStr
from typing import Optional, List
import datetime

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    profile_pic: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    bio: Optional[str] = None

    class Config:
        from_attributes = True

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    bio: Optional[str] = None
    profile_pic: Optional[str] = None

class GuestBase(BaseModel):
    name: str
    email: str
    status: Optional[str] = "Pending"

class GuestCreate(GuestBase):
    pass

class Guest(GuestBase):
    id: int
    event_id: int

    class Config:
        from_attributes = True

class TaskBase(BaseModel):
    title: str
    priority: Optional[str] = "Medium"
    completed: int = 0

class TaskCreate(TaskBase):
    pass

class Task(TaskBase):
    id: int
    event_id: int

    class Config:
        from_attributes = True

class EventBase(BaseModel):
    title: str
    description: str
    date: datetime.datetime
    location: str
    status: Optional[str] = "Upcoming"

class EventCreate(EventBase):
    pass

class Event(EventBase):
    id: int
    owner_id: int
    guests: List[Guest] = []
    tasks: List[Task] = []

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
