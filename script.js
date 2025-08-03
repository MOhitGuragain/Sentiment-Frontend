async function analyzeSentiment() {
  const review = document.getElementById("reviewInput").value.trim();
  const resultDiv = document.getElementById("result");
  const suggestionsBox = document.getElementById("suggestionsBox");

  if (!review) {
    resultDiv.textContent = "Please enter a review.";
    resultDiv.style.color = "red";
    resultDiv.classList.add("show");
    suggestionsBox.style.display = "none";
    return;
  }

  resultDiv.textContent = "Analyzing...";
  resultDiv.style.color = "black";
  resultDiv.classList.remove("positive", "negative");
  suggestionsBox.style.display = "none";

  try {
    const response = await fetch("http://localhost:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: review })
    });

    const data = await response.json();

    if (data.sentiment === "Positive") {
      resultDiv.innerHTML = "✅ <span class='positive'>Sentiment: Positive</span>";
      showSuggestions("Positive");
    } else {
      resultDiv.innerHTML = "❌ <span class='negative'>Sentiment: Negative</span>";
      showSuggestions("Negative");
    }

    resultDiv.classList.add("show");

  } catch (error) {
    resultDiv.textContent = "⚠️ Error connecting to the server.";
    resultDiv.style.color = "red";
    resultDiv.classList.add("show");
    showSuggestions("fallback");
    console.error(error);
  }
}

function showSuggestions(sentiment) {
  const suggestionsBox = document.getElementById("suggestionsBox");
  const cardContainer = document.getElementById("suggestionsCards");
  cardContainer.innerHTML = "";

  const positiveSuggestions = [
    {
      name: "Spice Fusion",
      desc: "Loved for its cozy ambiance.",
      link: "https://maps.google.com/?q=Spice+Fusion",
      image: "https://source.unsplash.com/featured/?restaurant,cozy"
    },
    {
      name: "Bella Italia",
      desc: "Authentic Italian dishes.",
      link: "https://maps.google.com/?q=Bella+Italia",
      image: "https://source.unsplash.com/featured/?italian,food"
    },
    {
      name: "Sushi World",
      desc: "Top-rated Japanese cuisine.",
      link: "https://maps.google.com/?q=Sushi+World",
      image: "https://source.unsplash.com/featured/?sushi,restaurant"
    }
  ];

  const negativeSuggestions = [
    {
      name: "Pizza Hub",
      desc: "Fast service and great taste!",
      link: "https://maps.google.com/?q=Pizza+Hub",
      image: "https://source.unsplash.com/featured/?pizza"
    },
    {
      name: "Green Leaf",
      desc: "Clean, healthy food options.",
      link: "https://maps.google.com/?q=Green+Leaf+Restaurant",
      image: "https://source.unsplash.com/featured/?salad,healthy"
    },
    {
      name: "Wok Express",
      desc: "Affordable and delicious Asian food.",
      link: "https://maps.google.com/?q=Wok+Express",
      image: "https://source.unsplash.com/featured/?noodles"
    }
  ];

  const fallbackSuggestions = [
    {
      name: "Tandoori Treat",
      desc: "Consistently good food.",
      link: "https://maps.google.com/?q=Tandoori+Treat",
      image: "https://source.unsplash.com/featured/?tandoori"
    },
    {
      name: "Café Delight",
      desc: "Reliable spot with fast service.",
      link: "https://maps.google.com/?q=Cafe+Delight",
      image: "https://source.unsplash.com/featured/?cafe,restaurant"
    },
    {
      name: "Ocean Bites",
      desc: "Crowd-favorite seafood joint.",
      link: "https://maps.google.com/?q=Ocean+Bites",
      image: "https://source.unsplash.com/featured/?seafood,restaurant"
    }
  ];

  let selected = [];

  if (sentiment === "Positive") {
    selected = positiveSuggestions;
  } else if (sentiment === "Negative") {
    selected = negativeSuggestions;
  } else {
    selected = fallbackSuggestions;
  }

  selected.forEach(r => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${r.image}" alt="${r.name}" />
      <h4>${r.name}</h4>
      <p>${r.desc}</p>
      <a href="${r.link}" target="_blank">View on Map</a>
    `;
    cardContainer.appendChild(card);
  });

  suggestionsBox.style.display = "block";
}


function fillExample() {
  document.getElementById("reviewInput").value = "The food was absolutely delicious and the staff were friendly!";
}
