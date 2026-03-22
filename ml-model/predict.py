import os
import sys

import joblib
import numpy as np
import pandas as pd

# Get the directory of this file (ml_model)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load model and encoder with full path
model = joblib.load(os.path.join(BASE_DIR, "crop_model.pkl"))
label_encoder = joblib.load(os.path.join(BASE_DIR, "label_encoder.pkl"))
feature_name=["N","P","K","temperature","humidity","ph","rainfall"]

# Read inputs from command line
N = float(sys.argv[1])
P = float(sys.argv[2])
K = float(sys.argv[3])
temperature = float(sys.argv[4])
humidity = float(sys.argv[5])
ph = float(sys.argv[6])
rainfall = float(sys.argv[7])

# Prepare input
features = pd.DataFrame([[N, P, K, temperature, humidity, ph, rainfall]],columns=feature_name)

# Predict
prediction_int = model.predict(features)[0]
prediction_crop = label_encoder.inverse_transform([prediction_int])[0]

# Print so Node.js can read
print(prediction_crop)