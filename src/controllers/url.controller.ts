import { Request, Response, NextFunction } from "express";
import { createShortUrl, getUrl } from "../services/url.service";

export const shortenUrl = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { originalUrl } = req.body;

    const url = await createShortUrl(originalUrl);

    res.status(201).json(url);
  } catch (err) {
    next(err);
  }
};

type UrlParams = {
  code: string;
};

export const redirectUrl = async (req: Request<UrlParams>, res: Response) => {
  console.log(req.params.code);
  const url = await getUrl(req.params.code);

  if (!url) {
    return res.status(404).json({
      message: "not found",
    });
  }

  res.redirect(url.originalUrl);
};
