import { prisma } from "../lib/prisma";
import { generateCode } from "../utils/generateCode";

export async function createShortUrl(originalUrl: string) {
  let code;
  let exists = true;

  while (exists) {
    code = generateCode();

    exists =
      (await prisma.url.findUnique({
        where: {
          shortCode: code,
        },
      })) !== null;
  }

  return prisma.url.create({
    data: {
      originalUrl,
      shortCode: code!,
    },
  });
}
export async function getUrl(code: string) {
  const url = await prisma.url.findUnique({
    where: {
      shortCode: code,
    },
  });

  if (!url) {
    return null;
  }

  await prisma.url.update({
    where: {
      shortCode: code,
    },
    data: {
      clickCount: {
        increment: 1,
      },
    },
  });

  return url;
}
