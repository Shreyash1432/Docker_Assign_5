from flask import Flask, request, jsonify

app = Flask(__name__)

FILE_NAME = "details.txt"


def read_data():
    records = []
    try:
        with open(FILE_NAME, "r") as file:
            for line in file:
                line = line.strip()
                if not line:
                    continue

                parts = line.split(",")

                record = {}
                for part in parts:
                    key, value = part.split("=")
                    record[key] = value

                records.append(record)
    except FileNotFoundError:
        pass

    return records


@app.route('/')
def home():
    return "Flask Backend Running"



@app.route('/data', methods=['GET'])
def get_data():
    return jsonify(read_data())



@app.route('/submit', methods=['POST'])
def submit():
    data = request.json

    name = data.get('name')
    email = data.get('email')
    phone = data.get('phone')

    
    with open(FILE_NAME, "a") as file:
        file.write(f"name={name},email={email},phone={phone}\n")

    return jsonify({
        "message": "Data saved successfully",
        "name": name,
        "email": email,
        "phone": phone
    })


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)