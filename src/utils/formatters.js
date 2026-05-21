const dashboardDateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

const messageTimeFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
});

export const formatDashboardDate = (date = new Date()) =>
  dashboardDateFormatter.format(date);

export const formatMessageTime = (date = new Date()) =>
  messageTimeFormatter.format(date);
