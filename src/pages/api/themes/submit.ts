import type {NextApiRequest, NextApiResponse} from 'next';

import {submissionError} from '../../../api/themes/submission-errors';
import {readSubmissionSession} from '../../../api/themes/submission-request';
import {submitTheme} from '../../../api/themes/submit';

export const config = {api: {bodyParser: {sizeLimit: '1mb'}}};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const session = readSubmissionSession(req, res);
    if (!session) {
        return;
    }
    try {
        res.status(201).json(await submitTheme(session.token, req.body));
    } catch (error) {
        const failure = submissionError(error);
        let status = 400;
        if (failure.code === 'session-expired') {
            status = 401;
        } else if (failure.code === 'github') {
            status = 502;
        }
        res.status(status).json({ok: false, ...failure});
    }
}
