import type { Request, Response } from "express";
import { getFile } from "../utils/files.js";

const data = JSON.parse(getFile("./mock_database.json"));
// const data = JSON.parse(fs.readFileSync("./mock_database.json", "utf-8"));

function login(req: Request, res: Response) {
  console.log(req.body);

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

export { login };
