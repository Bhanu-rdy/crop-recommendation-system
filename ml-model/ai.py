import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

# Load dataset
data = pd.read_csv("Crop_recommendation.csv")


X = data.drop('label', axis=1)
y = data['label']


# Encode crop labels
encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y)



# Split
X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)


# Train
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)


# Evaluate
y_pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, y_pred))

# Save the model
joblib.dump(model, "crop_model.pkl")
joblib.dump(encoder, "label_encoder.pkl")
print("Models saved successfully!")