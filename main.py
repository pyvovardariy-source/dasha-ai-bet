from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommendations = [
    """Ставить нужно на: Фора Team Spirit (-1.5)
Причина: Team Spirit показывает уверенную игру, а текущая разница в счете (1:0) свидетельствует о том, что они способны доминировать над соперником.
Вероятный класс команды выше, что увеличивает шансы на победу с заданной форой.
Прогнозируемая вероятность захода: 75%""",
    """Ставить нужно на: Победа G2 Esports
Причина: G2 Esports стабильно выигрывает ключевые раунды и демонстрирует отличную координацию.
Команда в отличной форме, что делает её фаворитом матча.
Прогнозируемая вероятность захода: 68%""",
    """Ставить нужно на: Тотал больше 2.5
Причина: обе команды активно атакуют, создают множество опасных моментов.
С высокой вероятностью матч будет результативным.
Прогнозируемая вероятность захода: 71%"""
]

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    # Здесь можно позже добавить анализ изображения через ИИ
    chosen = random.choice(recommendations)
    return {"recommendation": chosen}
