/**
 * Chat Streaming API Route
 * @route POST /api/chat
 */

import { NextRequest } from "next/server";
import {
  errorResponse,
  rateLimitResponse,
  validationErrorResponse,
} from "@/services/api-response";
import { streamChatResponse } from "@/services/gemini-service";
import {
  checkRateLimit,
  extractIpAddress,
  chatRateLimiter,
} from "@/services/rate-limiter";
import { RATE_LIMITS } from "@/config/constants";
import { chatMessageSchema } from "@/validators/schemas";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = extractIpAddress(request.headers);
    const rateLimit = checkRateLimit(
      chatRateLimiter,
      ip,
      RATE_LIMITS.CHAT_PER_MINUTE
    );

    if (!rateLimit.allowed) {
      return rateLimitResponse(rateLimit.resetAt);
    }

    // Parse and validate request body
    const body = await request.json();
    const validated = chatMessageSchema.safeParse(body);

    if (!validated.success) {
      return validationErrorResponse(
        "Invalid chat message",
        validated.error.issues
      );
    }

    const { message, conversationHistory } = validated.data;

    // Convert conversation history to Gemini Content format
    const geminiHistory = conversationHistory?.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }));

    // Create readable stream for SSE
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          // Stream response from Gemini
          for await (const chunk of streamChatResponse(
            message,
            geminiHistory
          )) {
            const data = `data: ${JSON.stringify({ content: chunk })}\n\n`;
            controller.enqueue(encoder.encode(data));
          }

          // Send completion signal
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          console.error("Chat streaming error:", error);
          const errorData = `data: ${JSON.stringify({ error: "Stream failed" })}\n\n`;
          controller.enqueue(encoder.encode(errorData));
          controller.close();
        }
      },
    });

    // Return SSE response
    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return errorResponse(
      "CHAT_FAILED",
      error instanceof Error ? error.message : "Failed to process chat message"
    );
  }
}
