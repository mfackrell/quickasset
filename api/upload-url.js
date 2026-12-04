async function handler(req, res) {
    // Compliance hold: do not initialize providers, parse input, issue upload tokens,
    // exchange OAuth codes, create new Stripe resources, or send mail.
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
        error: 'QUICKASSET_COMPLIANCE_HOLD',
        message: 'New seller enrollment, uploads and payment-link creation are disabled pending Stripe approval and verified compliance controls.'
    });
}
module.exports = handler;
