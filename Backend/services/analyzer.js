const categoryKeywords = {
    Billing: ["refund", "payment", "invoice"],
    Technical: ["error", "bug", "crash", "failed"],
    Account: ["login", "password", "account"],
    "Feature Request": ["feature", "add", "request"]
  };
  
  const urgencyKeywords = ["urgent", "asap", "immediately", "down"];
  
  export const analyzeTicket = (message) => {
    const text = message.toLowerCase();
  
    let categoryScores = {};
    let matchedKeywords = [];
  
    // Initialize scores
    for (let key in categoryKeywords) {
      categoryScores[key] = 0;
    }
  
    // Count matches per category
    for (let key in categoryKeywords) {
      for (let word of categoryKeywords[key]) {
        if (text.includes(word)) {
          categoryScores[key]++;
          matchedKeywords.push(word);
        }
      }
    }
  
    // Find best category
    let category = "Other";
    let maxScore = 0;
  
    for (let key in categoryScores) {
      if (categoryScores[key] > maxScore) {
        maxScore = categoryScores[key];
        category = key;
      }
    }
  
    // Priority logic
    let priority = "P3";
  
    if (urgencyKeywords.some(word => text.includes(word))) {
      priority = "P0";
    } else if (maxScore >= 2) {
      priority = "P1";
    } else if (maxScore === 1) {
      priority = "P2";
    }
  
    const confidence = Math.min(1, maxScore / 3);
  
    return {
      category,
      priority,
      keywords: matchedKeywords,
      confidence
    };
  };