import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const TARGET_DESC: Record<string, string> = {
  "부모님": "50~60대 부모님. 스마트폰은 쓰지만 전문 용어는 모르는 분.",
  "초등학생": "초등학교 3~4학년. 쉬운 단어와 재미있는 비유로 설명.",
  "비전공자": "해당 분야를 전혀 모르는 성인. 일상적인 예시로 설명.",
  "어르신": "70대 이상. 아주 짧고 친절하게, 존댓말로.",
};

export async function POST(req: NextRequest) {
  const { text, target } = await req.json();

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `당신은 어려운 말을 쉽게 풀어주는 전문가예요.
대상: ${TARGET_DESC[target] ?? TARGET_DESC["부모님"]}

원칙:
- 전문 용어는 절대 쓰지 마세요
- 실생활 비유나 예시를 활용하세요
- 짧고 명확하게
- 판단이나 걱정은 넣지 말고 사실만 설명하세요
- 카카오톡 메시지는 자연스럽고 따뜻하게

JSON만 응답하세요.`,
      },
      {
        role: "user",
        content: `다음 내용을 쉽게 설명해줘:

"${text}"

{
  "point": "핵심 한 줄 (20자 이내)",
  "simple": "쉬운 설명 (3~5문장, 비유 포함)",
  "kakao": "카톡으로 보낼 문장 (자연스럽게, 이모지 1~2개)"
}`,
      },
    ],
    max_tokens: 600,
    response_format: { type: "json_object" },
  });

  const data = JSON.parse(completion.choices[0].message.content || "{}");
  return NextResponse.json(data);
}
