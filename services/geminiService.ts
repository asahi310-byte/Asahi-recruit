
import { GoogleGenAI } from "@google/genai";
import { StudentSubmission } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudentSummary = async (submission: StudentSubmission): Promise<string> => {
  try {
    const prompt = `
      以下の学生のアンケート結果から、面談担当者向けの短いアドバイス（30文字以内）を生成してください。
      「プチ自慢」「就活の軸」「知りたいこと（本音）」を会話のフックにする提案をしてください。

      氏名: ${submission.name}
      気分: ${submission.mood}
      プチ自慢: ${submission.smallFlex}
      就活で重視すること: ${submission.jobValues.join(', ')} / ${submission.otherJobValue}
      知りたいこと: ${submission.concerns.join(', ')} / ${submission.otherConcern}
      3年後のビジョン: ${submission.futureVision}
      
      出力は日本語で、相手の「就活の軸」や「なりたい姿」に寄り添ったフォローポイントを1点だけ簡潔に伝えてください。
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        maxOutputTokens: 100,
        temperature: 0.8,
      },
    });

    return response.text?.trim() || "意欲的な学生です。就活の軸を深掘りしてみましょう。";
  } catch (error) {
    console.error("Gemini summary error:", error);
    return "フォロー優先。個別の質問から話題を広げましょう。";
  }
};
