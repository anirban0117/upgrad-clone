from flask import Flask, jsonify, request

app = Flask(__name__)

@app.route('/')
def home():
    return "Welcome to Upgrad Clone Backend! 🚀 API is running."

@app.route('/chat', methods=['POST'])
def chat():
    user_input = request.json.get("message", "")
    return jsonify({"reply": f"You said: {user_input}"})

@app.route('/health')
def health():
    return jsonify({"status": "ok"})

if __name__ == '__main__':
    app.run(port=5001, debug=True)

from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Welcome to Upgrad Clone Backend! 🚀 API is running."

# Chatbot API
@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")

    # Simple rule-based reply for now
    if "hello" in user_message.lower():
        bot_reply = "Hi there! How can I help you today?"
    elif "course" in user_message.lower():
        bot_reply = "We offer many courses. Which one are you interested in?"
    else:
        bot_reply = f"You said: {user_message}"

    return jsonify({"reply": bot_reply})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)


#from flask import Flask
#from flask_cors import CORS   # <-- add this

#app = Flask(__name__)
#CORS(app)   # <-- allow frontend to talk to backend


