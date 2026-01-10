import { connect } from "@/dbConfig/dgconfig";
import User from "@/models/userModell";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = request.json();

    // same as
    // const username = reqBody.username;
    // const email = reqBody.email;
    // const passsword = reqBody.passsword;

    const { username, email, passsword } = await reqBody;
    // validation
    console.log(reqBody);

    // It looks in the database and tries to find one user whose email matches the given email.
    const user = await User.findOne({ email });

    //  If a user with this email already exists, stop and send an error back to the frontend.
    if (user) {
      return NextResponse.json(
        { error: "user already exist" },
        { status: 400 }
      );
    }

    //  bcryptjs for encryption
    // 👉 “Create some random number to protect the password.”
    const salt = await bcryptjs.genSalt(10);
    // Mix the password with the random number and lock it
    const hashedPassword = await bcryptjs.hash(passsword, salt);

    // Prepare a new user with these details.
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    // This actually saves the user in the database
    const savedUser = await newUser.save();
    console.log(savedUser);

    // send mail verification
    await sendEmail({ email, emailType: "VERIFY", userId: savedUser._id });

    return NextResponse.json({
      message: "User register successfuly",
      succes: true,
      savedUser,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
