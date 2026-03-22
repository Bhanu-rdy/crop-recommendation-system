package com.crop.controller;

import com.crop.model.CropInput;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*") // Allows React to talk to this server
@RequestMapping("/api")
public class PredictController {

    @PostMapping("/predict")
    public ResponseEntity<Map<String, String>> predict(@RequestBody CropInput input) {

        try {
            ProcessBuilder pb = new ProcessBuilder(
                    "python",
                    "C:/Users/bhanu/Downloads/crop-recommendation-system/crop-recommendation-system/ml-model/predict.py",
                    String.valueOf(input.getN()),
                    String.valueOf(input.getP()),
                    String.valueOf(input.getK()),
                    String.valueOf(input.getTemperature()),
                    String.valueOf(input.getHumidity()),
                    String.valueOf(input.getPh()),
                    String.valueOf(input.getRainfall())
            );

            pb.redirectErrorStream(true);
            Process process = pb.start();

            // Read what Python prints
            BufferedReader reader = new BufferedReader(
                    new InputStreamReader(process.getInputStream())
            );

            String prediction = reader.readLine(); // e.g. "rice"
            process.waitFor();

            return ResponseEntity.ok(Map.of("prediction", prediction));

        } catch (Exception e) {
            return ResponseEntity.status(500)
                    .body(Map.of("error", "Prediction failed: " + e.getMessage()));
        }
    }
}