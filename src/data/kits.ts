import kitHrv from "@/assets/kit-hrv-starter.png";
import kitSleep from "@/assets/kit-sleep-sensing.png";
import kitStress from "@/assets/kit-stress-skin.png";
import kitMotion from "@/assets/kit-motion-activity.png";
import kitBreathing from "@/assets/kit-breathing-monitor.png";

import polarH10 from "@/assets/sensors/polar-h10.jpg";
import arduinoNano33Ble from "@/assets/sensors/arduino-nano-33-ble.jpg";
import neopixelRing24 from "@/assets/sensors/neopixel-ring-24.jpg";
import muse2 from "@/assets/sensors/muse-2.png";
import max30102 from "@/assets/sensors/max30102.jpg";
import veml7700 from "@/assets/sensors/veml7700.jpg";
import lsm6ds3 from "@/assets/sensors/lsm6ds3.jpg";
import groveGsr from "@/assets/sensors/grove-gsr.jpg";
import mlx90614 from "@/assets/sensors/mlx90614.jpg";
import adxl345 from "@/assets/sensors/adxl345.jpg";
import icm42688 from "@/assets/sensors/icm-42688.jpg";
import flexSensor from "@/assets/sensors/flex-sensor.jpg";
import bmp388 from "@/assets/sensors/bmp388.jpg";
import respBelt from "@/assets/sensors/resp-belt.jpg";
import mhZ19c from "@/assets/sensors/mh-z19c.jpg";
import memsMic from "@/assets/sensors/mems-mic.jpg";

export interface KitSensor {
  name: string;
  type: string;
  description: string;
  range?: string;
  image?: string;
}

export interface SensorKit {
  id: string;
  name: string;
  tagline: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  tags: string[];
  image: string;
  sensors: KitSensor[];
  components: string[];
  downloadUrl: string;
  dataFormat: string;
  dataSize: string;
  sampleRate: string;
  subjects: string;
  updated: string;
}

export const kits: SensorKit[] = [
  {
    id: "hrv-starter",
    name: "HRV Starter Kit",
    tagline: "Measure heart rate variability with clinical-grade accuracy",
    description:
      "The HRV Starter Kit uses a Polar H10 chest strap paired with an Arduino Nano 33 BLE to capture beat-to-beat intervals in real time. An RGB LED ring provides immediate visual feedback on heart rhythm patterns. Ideal for designers exploring biofeedback interfaces or stress-response visualisations.",
    difficulty: "Beginner",
    category: "Heart Rate",
    tags: ["HRV", "ECG", "Arduino", "BLE", "Biofeedback"],
    image: kitHrv,
    sensors: [
      {
        name: "Polar H10 ECG Electrode",
        type: "Electrocardiogram",
        description: "Medical-grade chest strap providing single-lead ECG at 130 Hz via BLE and ANT+.",
        range: "± 400 μV",
        image: polarH10,
      },
      {
        name: "Arduino Nano 33 BLE",
        type: "Microcontroller + BLE Radio",
        description: "Receives HR and RR-interval data over Bluetooth Low Energy and forwards it via USB serial.",
        image: arduinoNano33Ble,
      },
      {
        name: "Neopixel RGB Ring (24 LED)",
        type: "Actuator / Visual Feedback",
        description: "Maps real-time HRV coherence score to colour and brightness for immediate tangible feedback.",
        image: neopixelRing24,
      },
    ],
    components: [
      "Polar H10 chest strap",
      "Arduino Nano 33 BLE Sense",
      "Neopixel 24-LED ring",
      "Li-Po 3.7 V 400 mAh battery",
      "Snap electrode connectors",
      "USB-C cable + breadboard",
    ],
    downloadUrl: "https://physionet.org/content/rr-interval-healthy-subjects/1.0.0/",
    dataFormat: "CSV, JSON",
    dataSize: "1.2 GB",
    sampleRate: "130 Hz (ECG), 1 Hz (HRV features)",
    subjects: "72 subjects · 48 h each",
    updated: "Apr 21, 2026",
  },
  {
    id: "sleep-sensing",
    name: "Sleep Sensing Kit",
    tagline: "Record brain activity and sleep stages through the night",
    description:
      "Combines a Muse 2 EEG headband with a pulse oximeter and an ambient-light sensor to create a non-invasive sleep lab at home. The kit logs sleep stages, oxygen saturation, and light environment so designers can build personalised sleep coaching or artistic data-driven alarm experiences.",
    difficulty: "Intermediate",
    category: "Sleep",
    tags: ["EEG", "Sleep", "SpO2", "Ambient Light", "BLE"],
    image: kitSleep,
    sensors: [
      {
        name: "Muse 2 EEG Headband",
        type: "Electroencephalogram",
        description: "4-channel dry EEG (TP9, AF7, AF8, TP10) streaming at 256 Hz via Bluetooth.",
        range: "0.5–100 Hz bandwidth",
        image: muse2,
      },
      {
        name: "MAX30102 Pulse Oximeter",
        type: "Photoplethysmography (PPG) + SpO2",
        description: "Red/IR LED sensor measuring blood oxygen saturation and heart rate via I²C.",
        range: "70–100% SpO2",
        image: max30102,
      },
      {
        name: "VEML7700 Ambient Light",
        type: "Lux Meter",
        description: "High-accuracy ambient light sensor for correlating room lighting with sleep onset latency.",
        range: "0–120,000 lux",
        image: veml7700,
      },
      {
        name: "LSM6DS3 IMU",
        type: "Accelerometer + Gyroscope",
        description: "Detects sleep position changes and movement bursts for actigraphy scoring.",
        image: lsm6ds3,
      },
    ],
    components: [
      "Muse 2 EEG headband",
      "MAX30102 breakout board",
      "VEML7700 breakout board",
      "Raspberry Pi Zero 2 W",
      "LSM6DS3 IMU module",
      "16 GB microSD card",
      "Power bank 5 V 2 A",
    ],
    downloadUrl: "https://physionet.org/content/sleep-edfx/1.0.0/",
    dataFormat: "EDF+, CSV",
    dataSize: "3.8 GB",
    sampleRate: "256 Hz (EEG), 50 Hz (PPG), 1 Hz (light)",
    subjects: "197 recordings",
    updated: "Mar 10, 2026",
  },
  {
    id: "stress-skin",
    name: "Stress & Skin Response Kit",
    tagline: "Capture electrodermal activity, temperature and stress markers",
    description:
      "The Stress Kit centres on a Grove GSR sensor and a precision skin-temperature thermistor worn on the wrist, combined with an Empatica E4-compatible BLE bridge. It captures sympathetic nervous system arousal in real time — the raw material for stress-aware wearables, biofeedback games, and therapeutic tools.",
    difficulty: "Intermediate",
    category: "Stress",
    tags: ["EDA", "GSR", "Skin Temp", "Wearable", "Stress"],
    image: kitStress,
    sensors: [
      {
        name: "Grove GSR Sensor",
        type: "Galvanic Skin Response (EDA)",
        description: "Two dry electrodes measure skin conductance changes caused by sweat-gland activity during stress.",
        range: "0.5–20 μS",
        image: groveGsr,
      },
      {
        name: "MLX90614 IR Thermometer",
        type: "Skin Temperature",
        description: "Non-contact infrared sensor reads skin surface temperature to ± 0.5 °C via I²C.",
        range: "26–40 °C",
        image: mlx90614,
      },
      {
        name: "MAX30102 PPG + SpO2",
        type: "Photoplethysmography",
        description: "Captures pulse waveform for heart rate and pulse transit time alongside EDA.",
        range: "± 1 bpm accuracy",
        image: max30102,
      },
      {
        name: "ADXL345 Accelerometer",
        type: "Motion / Artefact Rejection",
        description: "3-axis accelerometer used to detect wrist movement and remove motion artefacts from EDA.",
        range: "± 16 g",
        image: adxl345,
      },
    ],
    components: [
      "Grove GSR finger electrodes",
      "MLX90614 IR thermometer module",
      "MAX30102 breakout",
      "ADXL345 breakout",
      "Arduino Nano Every",
      "Wrist strap enclosure (3D-print files included)",
      "Li-Po 3.7 V 250 mAh",
    ],
    downloadUrl: "https://archive.ics.uci.edu/dataset/465/wesad+wearable+stress+and+affect+detection",
    dataFormat: "CSV, pkl",
    dataSize: "760 MB",
    sampleRate: "700 Hz (EDA), 64 Hz (PPG), 32 Hz (accel)",
    subjects: "15 subjects · 3 conditions each",
    updated: "Feb 28, 2026",
  },
  {
    id: "motion-activity",
    name: "Motion & Activity Kit",
    tagline: "Track full-body movement and activity with a 9-axis IMU",
    description:
      "A versatile motion-capture kit built around the ICM-42688 9-axis IMU and a set of flex sensors. It records acceleration, orientation, and finger bend angles at high frequency — perfect for gesture-driven interfaces, rehabilitation tools, or physical-activity research prototypes.",
    difficulty: "Beginner",
    category: "Activity",
    tags: ["IMU", "Motion", "Gesture", "Flex Sensor", "Activity"],
    image: kitMotion,
    sensors: [
      {
        name: "ICM-42688-P 9-Axis IMU",
        type: "Accelerometer + Gyroscope + Magnetometer",
        description: "High-performance MEMS sensor with programmable output from 12.5 to 32 000 Hz.",
        range: "± 16 g / ± 2000 °/s",
        image: icm42688,
      },
      {
        name: "Flex Sensor 4.5″",
        type: "Bend / Angle",
        description: "Resistance-based flex sensor that changes resistance proportionally to bend angle, placed over finger joints.",
        range: "10 kΩ (flat) – 35 kΩ (90°)",
        image: flexSensor,
      },
      {
        name: "BMP388 Barometer",
        type: "Pressure / Altitude",
        description: "Absolute pressure sensor for floor-level detection and stair-count features.",
        range: "300–1250 hPa",
        image: bmp388,
      },
    ],
    components: [
      "ICM-42688-P IMU breakout",
      "3× Flex sensor 4.5″",
      "BMP388 breakout",
      "Arduino Nano 33 BLE Sense",
      "Conductive thread + fabric glove (pattern included)",
      "SD card logger shield",
    ],
    downloadUrl: "https://archive.ics.uci.edu/dataset/240/human+activity+recognition+using+smartphones",
    dataFormat: "CSV, HDF5",
    dataSize: "290 MB",
    sampleRate: "200 Hz (IMU), 50 Hz (flex)",
    subjects: "30 subjects · 6 activity types",
    updated: "Jan 15, 2026",
  },
  {
    id: "breathing-monitor",
    name: "Breathing Monitor Kit",
    tagline: "Measure respiratory rate, depth, and oxygen levels",
    description:
      "Pairs an elastic respiratory belt with a SpO2 finger clip and an exhaled-CO₂ sensor to build a complete picture of respiration. The kit generates data suitable for breathing biofeedback apps, guided meditation tools, or chronic-respiratory-disease monitoring prototypes.",
    difficulty: "Advanced",
    category: "Breathing",
    tags: ["Respiration", "SpO2", "CO2", "Breathing", "Biofeedback"],
    image: kitBreathing,
    sensors: [
      {
        name: "Respiratory Inductive Belt",
        type: "Chest/Abdomen Expansion",
        description: "Elastic belt with inductive coil — inductance changes proportionally to thorax circumference.",
        range: "0–15 cm expansion",
        image: respBelt,
      },
      {
        name: "MAX30102 SpO2",
        type: "Blood Oxygen Saturation",
        description: "PPG-based SpO2 reading correlated with breathing depth to detect hypopnea events.",
        range: "80–100% SpO2",
        image: max30102,
      },
      {
        name: "MH-Z19C CO₂ Sensor",
        type: "Infrared CO₂",
        description: "NDIR sensor measuring exhaled CO₂ concentration to compute end-tidal CO₂ as a ventilation proxy.",
        range: "0–5000 ppm",
        image: mhZ19c,
      },
      {
        name: "MEMS Microphone",
        type: "Acoustic Breathing",
        description: "Detects breath sounds and snoring events via acoustic envelope to cross-validate belt data.",
        range: "20 Hz – 10 kHz",
        image: memsMic,
      },
    ],
    components: [
      "Respiratory inductive plethysmography belt",
      "MH-Z19C CO₂ NDIR module",
      "MAX30102 finger clip",
      "ICS-43434 MEMS microphone",
      "Raspberry Pi 4 (2 GB)",
      "Custom PCB breakout (Gerbers included)",
      "12 V DC power adapter",
    ],
    downloadUrl: "https://physionet.org/content/bidmc/1.0.0/",
    dataFormat: "CSV, WFDB",
    dataSize: "540 MB",
    sampleRate: "125 Hz (belt), 50 Hz (SpO2), 1 Hz (CO2)",
    subjects: "53 ICU subjects",
    updated: "May 2, 2026",
  },
];
