import { Request, Response } from 'express';

export const uploadImage = (req: Request, res: Response) => {
    if (!req.file) {
        res.status(400).send('No file uploaded');
        return;
    }
    // Return relative path. The client will prepend the server URL.
    res.send({ filePath: `/uploads/${req.file.filename}` });
};
