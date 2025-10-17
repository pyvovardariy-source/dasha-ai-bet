const analyzeButton = document.getElementById('analyzeButton');
const backButton = document.getElementById('backButton');
const uploadSection = document.getElementById('uploadSection');
const resultSection = document.getElementById('resultSection');
const uploadedImage = document.getElementById('uploadedImage');
const recommendationText = document.getElementById('recommendationText');
const photoInput = document.getElementById('photoInput');
const languageSelect = document.getElementById('language');

// Переводы интерфейса
const translations = {
  ru: {
    analyze: "Проанализировать ставку",
    back: "⬅ Назад",
    created: "Создано нейросетью SportGPT © 2025",
    recommendation: "Рекомендация:\nСтавить нужно на: Фора Team Spirit (-1.5)\nПричина: Team Spirit показывает уверенную игру, а текущая разница в счете (1:0) свидетельствует о доминировании.\nПрогнозируемая вероятность захода: 75%"
  },
  en: {
    analyze: "Analyze Bet",
    back: "⬅ Back",
    created: "Created by SportGPT © 2025",
    recommendation: "Recommendation:\nBet on: Handicap Team Spirit (-1.5)\nReason: Team Spirit shows confident play, current score (1:0) indicates dominance.\nPredicted success rate: 75%"
  },
  es: {
    analyze: "Analizar Apuesta",
    back: "⬅ Atrás",
    created: "Creado por SportGPT © 2025",
    recommendation: "Recomendación:\nApuesta por: Hándicap Team Spirit (-1.5)\nRazón: Team Spirit muestra un juego fuerte.\nProbabilidad estimada: 75%"
  },
  pt: {
    analyze: "Analisar Aposta",
    back: "⬅ Voltar",
    created: "Criado por SportGPT © 2025",
    recommendation: "Recomendação:\nAposte em: Handicap Team Spirit (-1.5)\nMotivo: Team Spirit está jogando de forma dominante.\nChance prevista: 75%"
  },
  tr: {
    analyze: "Bahsi Analiz Et",
    back: "⬅ Geri",
    created: "SportGPT tarafından oluşturuldu © 2025",
    recommendation: "Öneri:\nBahis: Handikap Team Spirit (-1.5)\nSebep: Team Spirit baskın oynuyor.\nTahmini başarı: %75"
  },
  ar: {
    analyze: "تحليل الرهان",
    back: "⬅ رجوع",
    created: "تم الإنشاء بواسطة SportGPT © 2025",
    recommendation: "التوصية:\nالرهان على: Team Spirit (-1.5)\nالسبب: يلعب Team Spirit بثقة عالية.\nاحتمال النجاح المتوقع: 75%"
  }
};

// Установка языка интерфейса
function setLanguage(lang) {
  const t = translations[lang] || translations['ru'];
  analyzeButton.textContent = t.analyze;
  backButton.textContent = t.back;
  document.querySelector('footer').textContent = t.created;
  recommendationText.textContent = t.recommendation;
}

languageSelect.addEventListener('change', e => {
  setLanguage(e.target.value);
});

// Анализ фото
analyzeButton.addEventListener('click', () => {
  const file = photoInput.files[0];
  if (!file) {
    alert("Пожалуйста, выберите фото перед анализом.");
    return;
  }

  const reader = new FileReader();
  reader.onload = e => {
    uploadedImage.src = e.target.result;
    uploadSection.style.display = "none";
    resultSection.style.display = "block";
  };
  reader.readAsDataURL(file);
});

backButton.addEventListener('click', () => {
  resultSection.style.display = "none";
  uploadSection.style.display = "block";
});

// Устанавливаем язык по умолчанию
setLanguage('ru');
