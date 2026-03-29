from flask import Flask,render_template

from routes.auth_route import auth

from routes.student_routes import student

app = Flask(__name__)

@app.route('/')
def home():

    return render_template("login.html")


@app.route('/dashboard')
def dashboard():

    return render_template("index.html")


app.register_blueprint(auth)

app.register_blueprint(student)


if __name__=="__main__":

    app.run(debug=True,use_reloader=False)