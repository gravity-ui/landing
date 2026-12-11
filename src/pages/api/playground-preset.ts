import type {NextApiRequest, NextApiResponse} from 'next';

import {getPlaygroundExamplePreset} from '../../data/playgroundExamples';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({error: 'Method not allowed'});
    }

    const preset = getPlaygroundExamplePreset(req.body?.examplePresetId);
    if (!preset) {
        return res.status(404).json({error: 'Playground preset not found'});
    }

    return res.status(200).json(preset);
}
