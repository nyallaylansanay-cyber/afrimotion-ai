export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "POST") {
      return new Response("AfriMotion AI is running", {
        headers: cors
      });
    }

    try {
      const { prompt } = await request.json();

      if (!prompt || !prompt.trim()) {
        return Response.json(
          { error: "Please enter an image description." },
          { status: 400, headers: cors }
        );
      }

      const image = await env.AI.run(
        "@cf/black-forest-labs/flux-1-schnell",
        { prompt: prompt }
      );

      return new Response(image, {
        headers: {
          ...cors,
          "Content-Type": "image/png"
        }
      });

    } catch (error) {
      return Response.json(
        { error: "Image generation failed." },
        { status: 500, headers: cors }
      );
    }
  }
};