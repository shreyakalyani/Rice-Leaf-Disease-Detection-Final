from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
import numpy as np
from PIL import Image
import json

app = Flask(__name__)
CORS(app)

# ---------------------------------------------------
# Rebuild EfficientNetB4 architecture manually
# ---------------------------------------------------

base_model = tf.keras.applications.EfficientNetB4(
    input_shape=(224, 224, 3),
    include_top=False,
    weights=None
)

base_model.trainable = False

model = tf.keras.Sequential([
    base_model,
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(6, activation='softmax')
])

# ---------------------------------------------------
# Load trained weights
# ---------------------------------------------------

model.load_weights("../ml-models/efficientnetb4.weights.h5")

models = {
    "efficientnetb4": model
}

# ---------------------------------------------------
# Load class names
# ---------------------------------------------------

with open("../ml-models/class_names.json") as f:
    class_names = json.load(f)

# ---------------------------------------------------
# Correct EfficientNet preprocessing
# ---------------------------------------------------

def preprocess_image(image):
    image = image.resize((224, 224))
    image = np.array(image)
    image = tf.keras.applications.efficientnet.preprocess_input(image)
    image = np.expand_dims(image, axis=0)
    return image

# ---------------------------------------------------
# Prediction Route
# ---------------------------------------------------

@app.route("/predict", methods=["POST"])
def predict():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    if "model" not in request.form:
        return jsonify({"error": "No model selected"}), 400

    model_name = request.form["model"]

    if model_name not in models:
        return jsonify({"error": "Invalid model selected"}), 400

    try:
        image = Image.open(file).convert("RGB")
        processed_image = preprocess_image(image)

        prediction = models[model_name].predict(processed_image)

        predicted_index = np.argmax(prediction)
        predicted_class = class_names[predicted_index]
        confidence = float(np.max(prediction)) * 100

        return jsonify({
            "model": model_name,
            "disease": predicted_class,
            "confidence": round(confidence, 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ---------------------------------------------------
# Start Flask Server
# ---------------------------------------------------

if __name__ == "__main__":
    app.run(debug=True, port=8000)