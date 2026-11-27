/**
 * Family Profile Management API Route
 * @route POST /api/family
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  validationErrorResponse,
} from "@/services/api-response";
import { familyProfileSchema } from "@/validators/schemas";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json();
    const validated = familyProfileSchema.safeParse(body);

    if (!validated.success) {
      return validationErrorResponse(
        "Invalid family profile data",
        validated.error.issues
      );
    }

    const familyProfile = validated.data;

    // Generate IDs for family and members if not provided
    const familyId = familyProfile.id || randomUUID();
    const membersWithIds = familyProfile.members.map((member) => ({
      ...member,
      id: member.id || randomUUID(),
    }));

    const enrichedProfile = {
      ...familyProfile,
      id: familyId,
      members: membersWithIds,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return successResponse({
      profile: enrichedProfile,
      message: "Family profile created successfully",
    });
  } catch (error) {
    console.error("Family API error:", error);
    return errorResponse(
      "PROFILE_FAILED",
      error instanceof Error
        ? error.message
        : "Failed to process family profile"
    );
  }
}
