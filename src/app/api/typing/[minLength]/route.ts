import { NextResponse } from "next/server";

export const GET = async (
  _request: Request,
  context: { params: Promise<{ minLength: string }> },
) => {
  const { minLength } = await context.params;
  try {
    const response = await fetch(
      `https://api.quotable.io/random?minLength=${minLength}`,
    );
    const data = (await response.json()) as {
      content?: string;
      authorSlug?: string;
    };
    return NextResponse.json({
      quote: data.content,
      author: data.authorSlug,
    });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
};
