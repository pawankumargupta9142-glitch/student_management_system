from flask import Blueprint,request,jsonify

from models.user_model import find_user,create_user

from flask_bcrypt import Bcrypt

from utils.auth import create_token

auth=Blueprint('auth',__name__)

bcrypt=Bcrypt()


@auth.route('/register',methods=['POST'])

def register():

    data=request.json

    if find_user(data['email']):

        return jsonify({

        "error":"User exists"

        })

    hash_pass=bcrypt.generate_password_hash(

    data['password']

    ).decode('utf-8')

    create_user({

    "email":data['email'],

    "password":hash_pass

    })

    return jsonify({

    "message":"Registered"

    })


@auth.route('/login',methods=['POST'])

def login():

    data=request.json

    user=find_user(data['email'])

    if not user:

        return jsonify({

        "error":"User not found"

        })

    if bcrypt.check_password_hash(

    user['password'],

    data['password']

    ):

        token=create_token(data['email'])

        return jsonify({

        "token":token

        })

    return jsonify({

    "error":"Wrong password"

    })