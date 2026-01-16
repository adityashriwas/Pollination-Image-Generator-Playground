# AI Image Generator

A simple React-based image generation app powered by the Pollinations API.

## Features

- Generate images from text prompts
- Multiple AI models to choose from (flux, turbo, zimage, and more)
- Customize image dimensions (width/height)
- Prompt enhancement for better results
- Negative prompt support to avoid unwanted elements
- Seed control for reproducible results
- Safety filter toggle
- Download generated images
- Modern, responsive UI

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Pollinations API key (get one from [enter.pollinations.ai](https://enter.pollinations.ai))

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Get an API Key**: Visit [enter.pollinations.ai](https://enter.pollinations.ai) and create an account to get your API key
2. **Enter API Key**: Paste your API key in the "API Key" field
3. **Write a Prompt**: Describe the image you want to generate
4. **Customize Settings** (optional):
   - Select a different AI model
   - Adjust image dimensions
   - Add a negative prompt to avoid certain elements
   - Toggle prompt enhancement
   - Enable safety filters
5. **Click Generate**: Wait for your image to be generated
6. **Download**: Download the generated image if you like it

## Available Models

- **zimage** (default) - Fast and reliable
- **flux** - High-quality results
- **turbo** - Ultra-fast generation
- **gptimage** - Advanced quality
- **kontext** - Contextual understanding
- **seedream** - Creative variations
- **seedream-pro** - Enhanced seedream
- **nanobanana** - Lightweight model
- **nanobanana-pro** - Enhanced nanobanana

## Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Technologies Used

- React 18
- Vite
- Pollinations API
- CSS3

## License

MIT
