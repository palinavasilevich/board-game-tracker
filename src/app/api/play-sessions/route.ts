import { auth } from "@/auth";
import { prisma } from "@/src/lib/db";
import { type NextRequest } from "next/server";
import { z } from "zod";

const createSessionSchema = z.object({
  gameId: z.string().min(1),
  playedAt: z.iso.datetime({ offset: true }),
  durationMinutes: z.number().int().min(0).max(100_000).nullish(),
  notes: z.string().max(2000).nullish(),
  players: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(100),
        score: z.number().int().nullish(),
        isWinner: z.boolean().optional(),
      }),
    )
    .max(50)
    .default([]),
});

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const gameId = request.nextUrl.searchParams.get("gameId");
  if (!gameId) {
    return Response.json({ error: "gameId is required" }, { status: 400 });
  }

  const sessions = await prisma.playSession.findMany({
    where: { userId: session.user.id, gameId },
    include: { players: true },
    orderBy: { playedAt: "desc" },
  });

  return Response.json({ sessions });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = createSessionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  const { gameId, playedAt, durationMinutes, notes, players } = parsed.data;

  const game = await prisma.game.findUnique({ where: { id: gameId } });
  if (!game) {
    return Response.json({ error: "Game not found" }, { status: 404 });
  }

  const playSession = await prisma.playSession.create({
    data: {
      userId: session.user.id,
      gameId,
      playedAt: new Date(playedAt),
      durationMinutes: durationMinutes ?? null,
      notes: notes ?? null,
      players: {
        create: players.map((p) => ({
          name: p.name,
          score: p.score ?? null,
          isWinner: p.isWinner ?? false,
        })),
      },
    },
    include: { players: true },
  });

  return Response.json({ session: playSession }, { status: 201 });
}
