import { useState } from "react";
import "./ImageGenerator.css";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("zimage");
  const [width, setWidth] = useState(1024);
  const [height, setHeight] = useState(1024);
  const [enhance, setEnhance] = useState(false);
  const [negativePrompt, setNegativePrompt] = useState("worst quality, blurry");
  const [safe, setSafe] = useState(false);
  const [seed, setSeed] = useState(0);
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);

  const imageModels = [
    "zimage",
    "flux",
    "turbo",
    "gptimage",
    "kontext",
    "seedream",
    "seedream-pro",
    "nanobanana",
    "nanobanana-pro",
  ];

  const generateImage = async (e) => {
    e.preventDefault();

    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    if (!apiKey.trim()) {
      setError("Please enter your API key");
      return;
    }

    setLoading(true);
    setError("");
    setGeneratedImage(null);

    try {
      const params = new URLSearchParams({
        model,
        width: width.toString(),
        height: height.toString(),
        enhance: enhance.toString(),
        negative_prompt: negativePrompt,
        safe: safe.toString(),
        seed: seed === -1 ? "-1" : seed.toString(),
      });

      const url = `https://gen.pollinations.ai/image/${encodeURIComponent(
        prompt
      )}?${params.toString()}`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          setError("Invalid API key. Please check and try again.");
        } else if (response.status === 400) {
          setError("Invalid request parameters. Please check your inputs.");
        } else if (response.status === 500) {
          setError("Server error. Please try again later.");
        } else {
          setError(`Error: ${response.status} ${response.statusText}`);
        }
        return;
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError(err.message || "Failed to generate image. Please try again.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;

    const link = document.createElement("a");
    link.href = generatedImage;
    link.download = `generated-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="generator-container">
      <div className="generator-card">
        <h1>Pollination Image Generator Playground</h1>
        <p className="subtitle">Powered by Pollinations API</p>

        <div className="content-wrapper">
          <div className="form-section">
            <form onSubmit={generateImage} className="generator-form">
            {/* API Key Input */}
            <div className="form-group">
              <label htmlFor="apiKey">API Key *</label>
              <input
                type="password"
                id="apiKey"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your Pollinations API key"
                className="form-input"
              />
              <small>
                Get your key from{" "}
                <a
                  href="https://enter.pollinations.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  enter.pollinations.ai
                </a>
              </small>
            </div>

            {/* Prompt Input */}
            <div className="form-group">
              <label htmlFor="prompt">Prompt *</label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the image you want to generate..."
                className="form-textarea"
                rows="4"
              />
            </div>

            {/* Two Column Layout */}
            <div className="form-row">
              {/* Model Selection */}
              <div className="form-group">
                <label htmlFor="model">Model</label>
                <select
                  id="model"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="form-select"
                >
                  {imageModels.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Seed Input */}
              <div className="form-group">
                <label htmlFor="seed">Seed</label>
                <input
                  type="number"
                  id="seed"
                  value={seed}
                  onChange={(e) => setSeed(parseInt(e.target.value))}
                  placeholder="Random seed"
                  className="form-input"
                  min="-1"
                />
                <small>Use -1 for random</small>
              </div>
            </div>

            {/* Dimensions */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="width">Width</label>
                <input
                  type="number"
                  id="width"
                  value={width}
                  onChange={(e) => setWidth(parseInt(e.target.value))}
                  className="form-input"
                  min="256"
                  step="64"
                />
              </div>

              <div className="form-group">
                <label htmlFor="height">Height</label>
                <input
                  type="number"
                  id="height"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="form-input"
                  min="256"
                  step="64"
                />
              </div>
            </div>

            {/* Negative Prompt */}
            <div className="form-group">
              <label htmlFor="negativePrompt">Negative Prompt</label>
              <input
                type="text"
                id="negativePrompt"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                placeholder="What to avoid in the image"
                className="form-input"
              />
            </div>

            {/* Checkboxes */}
            <div className="form-row checkbox-row">
              <div className="form-group checkbox">
                <input
                  type="checkbox"
                  id="enhance"
                  checked={enhance}
                  onChange={(e) => setEnhance(e.target.checked)}
                />
                <label htmlFor="enhance">Enhance Prompt</label>
              </div>

              <div className="form-group checkbox">
                <input
                  type="checkbox"
                  id="safe"
                  checked={safe}
                  onChange={(e) => setSafe(e.target.checked)}
                />
                <label htmlFor="safe">Safety Filter</label>
              </div>
            </div>

            {/* Error Message */}
            {error && <div className="error-message">{error}</div>}

            {/* Submit Button */}
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? "Generating..." : "Generate Image"}
            </button>
            </form>
          </div>

          {/* Generated Image Display */}
          <div className="image-section">
            {generatedImage && (
            <div className="image-result">
              <h2>Generated Image</h2>
              <img
                src={generatedImage}
                alt="Generated"
                className="generated-image"
              />
              <button onClick={downloadImage} className="download-button">
                Download Image
              </button>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
