import jwt from "jsonwebtoken";
import { serialize } from "cookie";

export async function POST(request) {
  const { username, password } = await request.json();

  if (!username || !password) {
    return Response.json(
      { message: "Please provide username and password" },
      {
        status: 400,
      },
    );
  }

  //   jwt.sign(payload, secretOrPrivateKey, [options])
  const token = jwt.sign({ username }, "secretOrPrivateKey", {
    expiresIn: "7d",
  });

  //   serialize(name, value, options) || (cookie template)
  const serialized = serialize("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  // there is also next js way to to do it
  // in this way you dont have to return cookie in respose
  // but this can not be used in pyton, nodejs etc
  // const cookieStore = cookies();
  // await cookieStore.set("token", token, {
  //     httpOnly: true,
  //     secure: true,
  //     sameSite: "strict",
  //     maxAge: 60 * 60 * 24 * 7,
  //     path: "/",
  //   });

  console.log(serialized);

  return Response.json(
    { message: "go it" },

    // auto create cookie
    { headers: { "Set-Cookie": serialized } },
  );
}
