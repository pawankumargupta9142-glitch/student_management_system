from pymongo import MongoClient
import config

client=MongoClient(config.MONGO_URI)

db=client[config.DB_NAME]

users=db["users"]


def create_user(data):

    users.insert_one(data)


def find_user(email):

    return users.find_one({

    "email":email

    })