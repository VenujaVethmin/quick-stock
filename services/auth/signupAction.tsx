"use server";
import prisma from "@/lib/db";
import bcrypt from "bcryptjs";
import { toast } from "sonner";

export const signupAction = async (formData: FormData) => {
  // Sign up logic here
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  //check use esists
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (user?.email) {
    
    return -1;
  }

  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(password, salt);
  // In a real application, make sure to hash the password before storing it
  //create user
  const res = await prisma.user.create({
    data: {
      email,
      password: hash, // In a real application, make sure to hash the password before storing it
    },
  });

  if (res.id) {
    return 1
  }
};
