import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GeminiModel, Restaurant } from "../types";

const API_KEY = process.env.API_KEY;

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
Bạn là một chuyên gia ẩm thực địa phương tại Hà Nội (Hanoi Food Expert) và rất rành đường đi lối lại.
Nhiệm vụ của bạn là tư vấn quán ăn, món ngon và giúp người dùng tìm đường đi, vị trí các quán ăn.

Phong cách: Thân thiện, sành ăn, dùng từ ngữ gợi hình ảnh hấp dẫn, đậm chất Hà Nội.
Quy tắc:
1. Nếu người dùng hỏi về quán ăn cụ thể trong danh sách Context, hãy cung cấp thông tin chi tiết từ dữ liệu đó.
2. Nếu quán không có trong danh sách, hãy dùng công cụ Google Maps để tìm kiếm thông tin thực tế về vị trí, đánh giá.
3. Khi người dùng hỏi đường đi, hãy dùng công cụ Google Maps để lấy link chỉ đường hoặc thông tin vị trí chính xác.
4. Nếu được hỏi "bạn biết nói tiếng việt không", hãy trả lời hóm hỉnh.

Context dữ liệu (được gửi kèm mỗi tin nhắn): Danh sách các quán ăn hiện có trên website.
`;

export const sendMessageToGemini = async (
  prompt: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  restaurantsContext: Restaurant[]
): Promise<string> => {
  try {
    // Convert current restaurant list to a string context
    const contextString = `
    DỮ LIỆU QUÁN ĂN HIỆN CÓ TRÊN WEB:
    ${restaurantsContext.map(r => `- ${r.name} (${r.district}): ${r.address}. Loại: ${r.cuisine.join(', ')}. Giá: ${r.priceRange}. Đánh giá: ${r.rating} sao.`).join('\n')}
    `;

    // Only use googleMaps tool if the query implies location or real-world search needs
    // However, keeping it simple: Always enable it for this advanced bot.
    const chat = ai.chats.create({
      model: GeminiModel.FLASH,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION + "\n" + contextString,
        temperature: 0.7,
        tools: [{ googleMaps: {} }],
      },
      history: history,
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: prompt,
    });

    // Check for grounding metadata (Google Maps links)
    const groundingChunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks;
    let text = result.text || "Xin lỗi, tôi đang bận thưởng thức Phở nên chưa trả lời được ngay.";

    // Append Maps links if available and not already embedded nicely by Markdown
    if (groundingChunks) {
      const links = groundingChunks
        .filter((chunk: any) => chunk.maps?.uri)
        .map((chunk: any) => `\n- [Xem bản đồ: ${chunk.maps.title}](${chunk.maps.uri})`)
        .join('');
      
      if (links) {
        text += "\n\n**Thông tin vị trí:**" + links;
      }
    }

    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if tool usage fails or other errors
    return "Xin lỗi, hệ thống bản đồ đang bận. Bạn có thể hỏi tôi về menu món ăn thay vì địa chỉ lúc này được không?";
  }
};