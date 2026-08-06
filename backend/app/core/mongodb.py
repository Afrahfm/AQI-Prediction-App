from pymongo import MongoClient
from pymongo.database import Database
from .config import settings
import logging

logger = logging.getLogger(__name__)

class MongoDBClient:
    client: MongoClient = None
    db: Database = None

    @classmethod
    def connect(cls):
        try:
            # We parse the DB name from the URL, but fallback to 'aqi_db' if it's just mongodb://localhost:27017/
            cls.client = MongoClient(settings.MONGODB_URL)
            db_name = cls.client.get_database().name if cls.client.get_database().name else "aqi_db"
            cls.db = cls.client.get_database(db_name) 
            logger.info("Connected to MongoDB successfully")
        except Exception as e:
            # If no DB in URL, it raises ConfigurationError on get_database()
            cls.db = cls.client.get_database("aqi_db")
            logger.info("Connected to MongoDB successfully using default db aqi_db")

    @classmethod
    def get_db(cls) -> Database:
        if cls.db is None:
            cls.connect()
        return cls.db

def get_mongodb() -> Database:
    return MongoDBClient.get_db()
