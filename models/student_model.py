from pymongo import MongoClient
import config

client=MongoClient(config.MONGO_URI)

db=client[config.DB_NAME]

students=db["students"]


def get_all_students(skip=0,limit=10):

    data=[]

    for s in students.find().skip(skip).limit(limit):

        s['_id']=str(s['_id'])

        data.append(s)

    return data


def add_student(data):

    students.insert_one(data)


def update_student(id,data):

    students.update_one(

    {"id":id},

    {"$set":data}

    )


def delete_student(id):

    students.delete_one({

    "id":id

    })


def search_students(name):

    data=[]

    for s in students.find({

    "name":{"$regex":name,"$options":"i"}

    }):

        s['_id']=str(s['_id'])

        data.append(s)

    return data


def total_students():

    return students.count_documents({})