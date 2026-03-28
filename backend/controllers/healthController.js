export function healthCheck(req, res) {
  res.json({
    ok: true,
    service: 'smart-opd-queue-manager-backend',
    phase: 1,
    timestamp: new Date().toISOString(),
  })
}

