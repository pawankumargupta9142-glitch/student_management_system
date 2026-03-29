from flask import Blueprint,request,jsonify
from models.student_model import *
from utils.middleware import auth_required
import os

student=Blueprint('student',__name__)

UPLOAD="static/uploads"

if not os.path.exists(UPLOAD):

    os.makedirs(UPLOAD)


@student.route('/api/students')

def get_students():

    user=auth_required()

    if not user:

        return jsonify({"error":"Unauthorized"}),401

    page=int(request.args.get("page",1))

    limit=5

    skip=(page-1)*limit

    data=get_all_students(skip,limit)

    return jsonify(data)


@student.route('/api/students',
methods=['POST'])

def add():

    user=auth_required()

    if not user:

        return jsonify({"error":"Unauthorized"}),401

    form=request.form

    file=request.files.get("photo")

    filename=""

    if file:

        filename=file.filename

        file.save(

        UPLOAD+"/"+filename

        )

    student={

    "id":form['id'],

    "name":form['name'],

    "studentId":form['studentId'],

    "email":form['email'],

    "course":form['course'],

    "phone":form['phone'],

    "photo":filename

    }

    add_student(student)

    return jsonify({"message":"Added"})


@student.route('/api/stats')

def stats():

    return jsonify({

    "total":total_students()

    })