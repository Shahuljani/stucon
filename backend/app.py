from flask import Flask
from flask_cors import CORS
from models import create_tables
from routes import register_routes

app = Flask(__name__)
CORS(app)

create_tables()
register_routes(app)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
