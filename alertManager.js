const alerts = new Map(); 
// clé = channelId du ticket, valeur = userId du staff à alerter

module.exports = {
  setAlert(channelId, userId) {
    alerts.set(channelId, userId);
  },
  getAlert(channelId) {
    return alerts.get(channelId);
  },
  removeAlert(channelId) {
    alerts.delete(channelId);
  }
};
