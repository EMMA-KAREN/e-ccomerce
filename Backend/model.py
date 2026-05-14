from flask_sqlalchemy import SQLAlchemy

# Create database object
db = SQLAlchemy()

# User table
class User(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(100), unique=True)

    password = db.Column(db.String(200))

# Product table
class Product(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100))

    price = db.Column(db.Float)

    image = db.Column(db.String(300))
# Order table
class Order(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(db.Integer)

    total = db.Column(db.Float)