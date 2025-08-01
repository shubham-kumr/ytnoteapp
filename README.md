# YouTube Notes App

## About This Project

This YouTube Notes App was created during the **IBM Project Based Experimental Learning (PBEL)** Cloud Computing Workshop. The project focuses on learning Docker containerization and IBM Cloud deployment.

## Features

- Take timestamped notes while watching YouTube videos
- Search and play videos using YouTube video IDs
- Edit and delete notes anytime
- Click on timestamps to jump to specific video moments
- Notes are saved locally in your browser

## Technologies Used

- **React** - Frontend framework
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Docker** - Containerization
- **IBM Cloud** - Deployment platform

## Quick Start

### Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/shubham-kumr/ytnoteapp.git
   cd ytnoteapp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the app:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser

### Docker Commands

Build and run with Docker:
```bash
# Production
docker build -t youtubenotes:prod .
docker run -d -p 3000:80 --name youtube-notes-app-prod youtubenotes:prod

# Development
docker build -f Dockerfile.dev -t youtubenotes:dev .
docker run -p 5173:5173 -v $(pwd):/app -v /app/node_modules youtubenotes:dev

# Using Docker Compose (Recommended)
docker-compose up --build -d                    # Production
docker-compose -f docker-compose.dev.yml up     # Development
```

**Access the application:**
- Production: `http://localhost:3000`
- Development: `http://localhost:5173`

## How to Use

1. Enter a YouTube video ID in the search bar
2. Watch the video that loads
3. Click "Add New Note" to create timestamped notes
4. Click on any note's timestamp to jump to that moment in the video
5. Edit or delete notes as needed

## Learning Goals (IBM PBEL Workshop)

- Build modern React applications
- Learn Docker containerization
- Deploy to IBM Cloud
- Understand cloud computing concepts
- Practice DevOps workflows

## Developer

**Shubham Kumar**  
IBM PBEL Workshop Participant  
GitHub: [@shubham-kumr](https://github.com/shubham-kumr)

---

*Project created as part of IBM Project Based Experimental Learning (PBEL) Cloud Computing Workshop*
