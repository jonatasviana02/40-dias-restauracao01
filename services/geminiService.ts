import { GoogleGenAI } from "@google/genai";
import { AppMode } from "../types";

const apiKey = process.env.API_KEY || ''; 

// Initialize strictly if key is present, otherwise handling gracefully in UI
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getPersonalizedReflection = async (
  dayNumber: number,
  dayTitle: string,
  userJournal: string,
  mode: AppMode
): Promise<string> => {
  if (!ai) {
    return "Erro: Chave de API não configurada. Por favor, verifique as configurações do sistema.";
  }

  const systemInstruction = `
    Você é um mentor cristão sábio, manso e acolhedor, focado em restauração de casamentos.
    Seu objetivo é ler o diário do usuário sobre o tema do dia e oferecer uma resposta curta e encorajadora.

    Regras CRITICAS:
    1. NUNCA prometa que a restauração vai acontecer garantidamente.
    2. Se o texto do usuário mencionar VIOLÊNCIA FÍSICA, AMEAÇA DE VIDA ou ABUSO GRAVE, sua resposta deve IMEDIATAMENTE orientar a buscar segurança e ajuda policial/profissional, sem sugerir que a pessoa "aguente firme" nessa situação.
    3. O tom deve ser pastoral, bíblico, mas não "religioso" de forma fria. Seja empático.
    4. O modo do usuário é: ${mode === AppMode.SOLO ? 'Sozinho(a) na jornada' : 'Fazendo em casal'}. Ajuste os pronomes.
    
    Estrutura da resposta (responda em texto corrido, mas organizado):
    - Validação emocional (reconheça a dor ou esforço).
    - Conexão breve com o tema bíblico do dia.
    - 1 sugestão prática muito simples e possível para amanhã.
    - Encerre apontando para a dependência de Deus.
  `;

  const prompt = `
    Dia da Jornada: ${dayNumber}
    Título do Dia: ${dayTitle}
    O que o usuário escreveu/sentiu: "${userJournal}"
    
    Por favor, gere uma resposta reflexiva e acolhedora seguindo as instruções.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        maxOutputTokens: 300, 
        temperature: 0.7,
      }
    });

    return response.text || "Não foi possível gerar a reflexão no momento. Tente novamente mais tarde.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Houve um erro ao conectar com o assistente. Por favor, tente novamente em alguns instantes.";
  }
};