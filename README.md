# Vision Beyond Sight

Smart assistive system for visually impaired people.

## Overview

Vision Beyond Sight is designed to help visually impaired users with real-time obstacle detection, voice alerts, and GPS-based walking navigation.

## Features

- Voice-based destination input
- Google Maps walking directions with audio guidance
- Real-time obstacle detection using YOLOv8
- Audio feedback with text-to-speech

## Project Structure

- `backend/` — backend services and AI/vision logic
- `frontend/` — React-based user interface

## Getting Started

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Requirements

- Python 3.x
- Node.js and npm
- OpenCV / YOLOv8 dependencies for obstacle detection
- Google Maps API access if required by the navigation feature

## Notes

This repository currently contains separate README files in `backend/` and `frontend/`. This root README provides a quick project overview for the full application.
