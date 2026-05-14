from flask import flask

app =flask(__name__)

app.route('/')
def home ():
    return "bacckend running"

@app.route('/login')
def login():
    pass
@app.route('/products')
def products():
    pass
if __name__ == '__main__':
  app.run(debug=true)
