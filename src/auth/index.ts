import type { Request, Response } from "express";
import { getFile, writeFile } from "../utils/files.js";

const data = JSON.parse(getFile("./mock_database.json"));
// const data = JSON.parse(fs.readFileSync("./mock_database.json", "utf-8"));

function login(req: Request, res: Response) {
  let email: string = req.body.email;
  let password: string = req.body.password;

  if (email && password) {
    let user = data.find((user: any) => user.email === email);
    if (!user) {
      res.json({ message: "User not found" });
      return;
    }

    if (user.password !== password) {
      res.json({ message: "Incorrect password" });
      return;
    }

    res.json({
      message: "Login successful",
      data: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
      },
    });
  } else {
    res.json({ message: "Login failed" });
  }
}

function signUp(req: Request, res: Response) {
  let user = req.body;

  if (
    !user.firstName ||
    !user.lastName ||
    !user.phoneNumber ||
    !user.email ||
    !user.password
  ) {
    res.json({ message: "Missing required fields" });
    return;
  } else {
    for (let i = 0; i < data.length; i++) {
      if (data[i].email === user.email) {
        res.status(409).json({ message: "User already exists" });
        return;
      }
    }

    user.id = data.length + 1;
    data.push(user);

    writeFile("./mock_database.json", JSON.stringify(data, null, 2));
    res.status(201).json({ message: "Sign up successful" });
  }
}

export { login, signUp };
