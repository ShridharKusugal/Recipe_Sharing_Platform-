import { Request, Response, NextFunction } from 'express';
import { NewsletterSubscriber } from '../models/NewsletterSubscriber.js';

export const subscribe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email } = req.body;

    const existing = await NewsletterSubscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(200).json({
        success: true,
        message: "You're already subscribed to Savorly! Check your inbox soon for seasonal recipe inspirations.",
      });
      return;
    }

    await NewsletterSubscriber.create({
      email: email.toLowerCase(),
    });

    res.status(201).json({
      success: true,
      message: 'Welcome to the Savorly kitchen! Thank you for subscribing.',
    });
  } catch (error) {
    next(error);
  }
};
