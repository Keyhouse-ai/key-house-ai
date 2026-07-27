export type StructuredMockResponse = {
  kind: "structured";
  title: string;
  meaning: string;
  discoveryQuestions: string[];
  recommendedAction: string;
};

export type TextMockResponse = {
  kind: "text";
  content: string;
};

export type MockResponse = StructuredMockResponse | TextMockResponse;

const PRICE_HIGH_RESPONSE: StructuredMockResponse = {
  kind: "structured",
  title: "Understanding the Objection",
  meaning:
    "The customer is comparing the project with another option or doesn't yet see enough value.",
  discoveryQuestions: [
    "Compared to which project?",
    "What price were you expecting?",
    "What matters more to you besides price?",
  ],
  recommendedAction:
    "Understand the comparison before defending the price.",
};

export function getMockResponse(question: string): MockResponse {
  const normalized = question.trim().toLowerCase();

  if (normalized === "customer says price is high") {
    return PRICE_HIGH_RESPONSE;
  }

  return {
    kind: "text",
    content:
      "AI responses are not connected yet. Try asking: “Customer says price is high” for a sample objection handler reply.",
  };
}
