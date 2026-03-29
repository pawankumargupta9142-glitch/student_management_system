import jwt
import datetime
import config


def create_token(email):

    payload={

        "user":email,

        "exp":
        datetime.datetime.utcnow()
        +datetime.timedelta(hours=5)

    }

    token=jwt.encode(

    payload,

    config.SECRET,

    algorithm="HS256"

    )

    return token if isinstance(token,str) else token.decode()



def verify_token(token):

    try:

        data=jwt.decode(

        token,

        config.SECRET,

        algorithms=["HS256"]

        )

        return data

    except:

        return None