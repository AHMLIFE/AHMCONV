const express = require("express");
const cors = require("cors");
const ytdlp = require("yt-dlp-exec");

const app = express();

app.get("/", (req, res) => {
  res.send("AHMCONV Backend is running 🚀");
});

app.use(cors({ exposedHeaders: ["Content-Disposition"] }));

app.get("/api/info", async (req, res) => {
  const { url } = req.query;

  if (!url) return res.status(400).send("URL required");

  try {
    const rawOutput = await ytdlp(url, {
      dumpJson: true,
      noWarnings: true,
    });

    res.json({
      title: rawOutput.title,
      thumbnail: rawOutput.thumbnail,
    });
  } catch (err) {
    console.error("Info error:", err);
    res.status(500).send("Error fetching media info");
  }
});

app.get("/api/download", async (req, res) => {
  const { url, format, quality, title } = req.query;

  if (!url) return res.status(400).send("URL required");

  const safeTitle = title
    ? title.replace(/[^a-z0-9_ \-]/gi, "").trim() || "download"
    : "download";

  try {
    if (format === "mp3") {
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${safeTitle}.mp3"`
      );

      const args = {
        extractAudio: true,
        audioFormat: "mp3",
        output: "-",
      };

      if (quality && quality !== "default") {
        args.audioQuality = quality;
      }

      const subprocess = ytdlp.exec(url, args);
      subprocess.stdout.pipe(res);

      subprocess.on("error", (err) => {
        console.error("Audio download error:", err);
        if (!res.headersSent) res.status(500).send("Error streaming audio");
      });
    } else {
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${safeTitle}.mp4"`
      );

      const args = {
        format:
          quality && quality !== "default"
            ? `bestvideo[height<=${quality}]+bestaudio/best`
            : "best",
        output: "-",
      };

      const subprocess = ytdlp.exec(url, args);
      subprocess.stdout.pipe(res);

      subprocess.on("error", (err) => {
        console.error("Video download error:", err);
        if (!res.headersSent) res.status(500).send("Error streaming video");
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error processing video");
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
