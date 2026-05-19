export async function POST({ request }) {
  const body = await request.json();

  console.log("Reservation received:", body);

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return Response.json({
    success: true,
  });
}
