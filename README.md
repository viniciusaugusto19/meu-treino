# Meu Treino em Casa

App de treino Superior / Inferior, 4 dias por semana, feito para o celular. Funciona sem internet depois da primeira abertura.

## O que faz

- Abre no treino do dia: segunda Superior A, terça e sexta Inferior A, quinta Superior B
- Marca as séries e inicia o descanso
- Guarda carga e reps, mostra a última vez e avisa quando subir a carga
- Mostra a animação e os pontos de postura de cada exercício
- Soma proteína e calorias do dia e compara a média semanal do peso
- Três modos: Halteres, Misto e Calistenia (só peso do corpo), com trilhas do iniciante ao avançado
- Muda o treino com IA: inclui ou troca exercícios, dá ênfase a um músculo e analisa fotos do shape
- Salva e restaura uma cópia dos dados

## Publicar

Em **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)` e toque em **Save**. Depois de alguns minutos, o app abre em https://viniciusaugusto19.github.io/meu-treino/

## Instalar na tela inicial

- **Android (Chrome):** menu ⋮ > Adicionar à tela inicial
- **iPhone (Safari):** Compartilhar > Adicionar à Tela de Início

## Dados

Carga, reps, comida, peso e histórico ficam só no aparelho e não vão para o GitHub. A exceção é o que você envia ao treinador com IA. Para trocar de celular, use **Histórico > Salvar cópia** e depois **Restaurar**.

## Treinador com IA

Toque em **IA** e cole uma chave do Gemini, criada em https://aistudio.google.com/apikey. A chave fica só no aparelho: nunca coloque uma chave neste repositório, que é público. Nada muda no treino sem você tocar em **Aplicar**.

Pedidos, fotos e as cargas dos últimos treinos vão para o Google. Na chave grátis, o Google pode usar esse conteúdo para melhorar os produtos dele.

## Mudar o treino

Pelo app, use a **IA**. Os treinos originais ficam em `WORKOUTS`, no `app.js`; as trilhas e os modos, em `TRACKS` e `MODES`, no `calistenia.js`. Mantenha o `id` de cada exercício para não perder o histórico dele.
