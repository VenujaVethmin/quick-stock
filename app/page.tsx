import prisma from "@/lib/db";
import Image from "next/image";

export default async function Home() {
  const data = await prisma.user.findMany();
  console.log(data);
  return (
    <div className="">
      {data?.map((user)=> (
        <div key={user.id}>{user.email}</div>
      ))}
    </div>
  );
}
