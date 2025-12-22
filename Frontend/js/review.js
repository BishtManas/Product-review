// ===============================
// SAMPLE REVIEWS (DEMO DATA)
// ===============================

const sampleReviews = {
  amazon: [
    { text: "Amazing product! Loved it ❤️", rating: 5 },
    { text: "Best phone ever best phone ever best phone ever", rating: 5 },
    { text: "Battery is decent, camera is good.", rating: 4 },
    { text: "Worst product totally waste of money", rating: 1 },
    { text: "Nice 👍", rating: 5 }
  ],

  flipkart: [
    { text: "Value for money", rating: 4 },
    { text: "Excellent excellent excellent excellent", rating: 5 },
    { text: "Delivered on time, works fine", rating: 4 },
    { text: "Fake product please don't buy", rating: 1 }
  ],

  myntra: [
    { text: "Fabric quality is good", rating: 4 },
    { text: "Looks exactly like image", rating: 5 },
    { text: "Superb superb superb superb", rating: 5 },
    { text: "Size issue but return was easy", rating: 3 }
  ]
};

// ===============================
// MAIN FUNCTION
// ===============================

function analyzeReviews() {
  const url = document.getElementById("productUrl").value.toLowerCase();
  const resultDiv = document.getElementById("analysisResult");

  if (!url) {
    resultDiv.innerHTML = "⚠️ Please paste a product URL.";
    return;
  }

  let platform = detectPlatform(url);

  if (!platform) {
    resultDiv.innerHTML = "❌ Unsupported platform.";
    return;
  }

  const reviews = sampleReviews[platform];
  const analysis = detectFakeReviews(reviews);

  renderResult(platform, analysis);
}

// ===============================
// PLATFORM DETECTION
// ===============================

function detectPlatform(url) {
  if (url.includes("amazon")) return "amazon";
  if (url.includes("flipkart")) return "flipkart";
  if (url.includes("myntra")) return "myntra";
  return null;
}

// ===============================
// FAKE REVIEW LOGIC
// ===============================

function detectFakeReviews(reviews) {
  let fake = 0;
  let genuine = 0;

  reviews.forEach(review => {
    const text = review.text.toLowerCase();

    const repeatedWords = /(.)\1{3,}/;
    const veryShort = text.length < 10;
    const repeatedPhrases = text.split(" ").length < 4 && review.rating === 5;

    if (repeatedWords.test(text) || veryShort || repeatedPhrases) {
      fake++;
    } else {
      genuine++;
    }
  });

  const total = reviews.length;
  const fakePercent = Math.round((fake / total) * 100);
  const genuinePercent = 100 - fakePercent;

  return { fake, genuine, fakePercent, genuinePercent };
}

// ===============================
// UI RENDER
// ===============================

function renderResult(platform, data) {
  const resultDiv = document.getElementById("analysisResult");

  resultDiv.innerHTML = `
    <h3>🔍 Review Analysis Result</h3>
    <p><strong>Platform:</strong> ${platform.toUpperCase()}</p>

    <div style="margin-top:10px;">
      ✅ Genuine Reviews: <strong>${data.genuine}</strong><br>
      🚩 Fake Reviews: <strong>${data.fake}</strong>
    </div>

    <div style="margin-top:10px;">
      🟢 Genuine: ${data.genuinePercent}% <br>
      🔴 Fake: ${data.fakePercent}%
    </div>

    <p style="margin-top:12px; font-weight:600;">
      ⭐ Trust Score: ${5 - (data.fakePercent / 25)} / 5
    </p>
  `;
}

async function analyzeReviews() {
  const url = document.getElementById("productUrl").value;
  const resultDiv = document.getElementById("analysisResult");

  if (!url) {
    resultDiv.innerHTML = "⚠️ Please enter a product URL";
    return;
  }

  resultDiv.innerHTML = "🔍 Analyzing reviews...";

  try {
    const response = await fetch("http://127.0.0.1:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url })
    });

    const data = await response.json();

    resultDiv.innerHTML = `
      <h3>Analysis Result</h3>
      <p><strong>Platform:</strong> ${data.platform}</p>
      <p><strong>Fake Reviews:</strong> ${data.fake_reviews}%</p>
      <p><strong>Genuine Reviews:</strong> ${data.genuine_reviews}%</p>
      <p><strong>Trust Score:</strong> ${data.trust_score}/100</p>
      <p><strong>Verdict:</strong> ${data.verdict}</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = "❌ Server error. Make sure backend is running.";
  }
}
