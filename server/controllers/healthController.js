const getHealth = (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'ticket-booking-server',
    timestamp: new Date().toISOString()
  })
}

module.exports = { getHealth }
