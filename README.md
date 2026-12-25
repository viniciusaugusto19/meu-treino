# Meu Treino em Casa

App de treino Superior / Inferior, 4 dias por semana, feito para o celular. Funciona sem internet depois da primeira abertura.

## O que faz

- Abre no treino do dia: segunda Superior A, terça e sexta Inferior A, quinta Superior B
- Marca as séries e inicia o descanso
- Guarda carga e reps, mostra a última vez e avisa quando subir a carga
- Mostra a animação e os pontos de postura de cada exercício
- Soma proteína e calorias do dia e compara a média semanal do peso
- Salva e restaura uma cópia dos dados

## Publicar

Em **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)` e toque em **Save**. Depois de alguns minutos, o app abre em https://viniciusaugusto19.github.io/meu-treino/

## Instalar na tela inicial

- **Android (Chrome):** menu ⋮ > Adicionar à tela inicial
- **iPhone (Safari):** Compartilhar > Adicionar à Tela de Início

## Dados

Carga, reps, comida, peso e histórico ficam só no aparelho e não vão para o GitHub. Para trocar de celular, use **Histórico > Salvar cópia** e depois **Restaurar**.

## Mudar o treino

Edite a lista `WORKOUTS` no `app.js`. Mantenha o `id` de cada exercício para não perder o histórico dele.
